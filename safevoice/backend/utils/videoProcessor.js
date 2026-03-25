import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";

ffmpeg.setFfmpegPath(ffmpegPath);

export const extractFrames = (videoPath) => {
    return new Promise((resolve, reject) => {
        const outputFolder = "uploads";

        const filenames = [
            `frame-${Date.now()}-1.jpg`,
            `frame-${Date.now()}-2.jpg`,
            `frame-${Date.now()}-3.jpg`,
        ];

        ffmpeg(videoPath)
            .screenshots({
                count: 3,
                folder: outputFolder,
                filename: "frame-%i.jpg",
            })
            .on("end", () => {
                resolve([
                    `${outputFolder}/frame-1.jpg`,
                    `${outputFolder}/frame-2.jpg`,
                    `${outputFolder}/frame-3.jpg`,
                ]);
            })
            .on("error", (err) => {
                console.log("FFMPEG ERROR:", err.message);
                reject(err);
            });
    });
};