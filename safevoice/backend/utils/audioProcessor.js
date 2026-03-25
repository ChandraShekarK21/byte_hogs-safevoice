import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const audioToText = async (audioPath) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-latest",
  });

  const audio = fs.readFileSync(audioPath);

  const result = await model.generateContent([
    {
      inlineData: {
        data: audio.toString("base64"),
        mimeType: "audio/mpeg",
      },
    },
    {
      text: "Transcribe this audio clearly.",
    },
  ]);

  return result.response.text();
};