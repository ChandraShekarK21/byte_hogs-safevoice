import { GoogleGenerativeAI } from "@google/generative-ai";
import { extractFrames } from "../utils/videoProcessor.js";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeComplaint = async (text, files) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
    });

    let parts = [
      {
        text: `
You are an AI system for harassment complaint verification.

You will receive:
1. Complaint text
2. Evidence (image/audio/video)

TASK:

STEP 1 → Analyze complaint TEXT:
- classify type (verbal, physical, cyber, sexual)
- determine severity (low, medium, critical)

STEP 2 → Analyze EVIDENCE:
- describe what is present in the evidence

STEP 3 → CROSS-VERIFY:
- compare evidence with complaint
- check if evidence supports the claim

STRICT RULES:

Severity:
- MUST depend ONLY on TEXT

Evidence Quality:
- valid → clearly supports complaint
- weak → unclear or partial
- suspicious → unrelated or fake

MATCHING:
- If evidence content matches complaint → high confidence
- If mismatch → low confidence

Also decide:
- estimated_time (1–7 days)
- action (warning | review | escalate)

Return ONLY JSON:

{
  "type": "...",
  "severity": "...",
  "estimated_time": number,
  "action": "...",
  "evidence_quality": "...",
  "confidence": number
}
        `,
      },
      { text: text },
    ];

    // 🖼 IMAGE
    if (files?.image?.[0]) {
      const image = fs.readFileSync(files.image[0].path);

      parts.push({
        inlineData: {
          data: image.toString("base64"),
          mimeType: "image/jpeg",
        },
      });

      parts.push({
        text: "Carefully compare this image with the complaint and verify if they match.",
      });
    }

    // 🎤 AUDIO
    if (files?.audio?.[0]) {
      const audio = fs.readFileSync(files.audio[0].path);

      parts.push({
        inlineData: {
          data: audio.toString("base64"),
          mimeType: "audio/mpeg", // change if needed
        },
      });

      parts.push({
        text: "Analyze this audio and check if it supports the complaint.",
      });
    }

    // 🎥 VIDEO → FRAME
    if (files?.video?.[0]) {
      try {
        const framePaths = await extractFrames(files.video[0].path);

        for (let path of framePaths) {
          if (fs.existsSync(path)) {
            const frame = fs.readFileSync(path);

            parts.push({
              inlineData: {
                data: frame.toString("base64"),
                mimeType: "image/jpeg",
              },
            });
          }
        }
        parts.push({
          text: "These frames are extracted from the video. Compare them with the complaint carefully.",
        });

      } catch (err) {
        console.log("VIDEO ERROR:", err.message);

        parts.push({
          text: "Video could not be processed. Treat evidence as weak.",
        });
      }
    }

    // ❗ NO FILE CASE
    if (!files?.image && !files?.audio && !files?.video) {
      parts.push({
        text: "No evidence provided. Mark evidence_quality as weak.",
      });
    }

    // 🔥 FINAL CROSS-VERIFICATION (VERY IMPORTANT)
    parts.push({
      text: "Carefully compare ALL provided evidence (image, audio, video) with the complaint and verify if they truly match. If any evidence is unrelated, mark evidence_quality as suspicious.",
    });

    // 🚀 CALL GEMINI
    const result = await model.generateContent(parts);

    const raw = result.response.text();
    console.log("GEMINI RAW:", raw);

    const jsonMatch = raw.match(/{[\s\S]*}/);
    if (!jsonMatch) throw new Error("Invalid JSON from Gemini");

    return JSON.parse(jsonMatch[0]);

  } catch (err) {
    console.log("AI ERROR:", err.message);
    throw err;
  }
};