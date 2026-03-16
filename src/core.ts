import path from "path";
import { transcribeAudio } from "./utils/transcribeAudio";

const FILES_DIR = path.resolve(__dirname, "../../files");

export const coreService = async () => {
  const fileName = "testing_audio.mp3";

  const filePath = path.join(FILES_DIR, fileName);

  console.log("Resolved file path:", filePath);

  const transcript = await transcribeAudio(filePath);

  console.log("Transcript:", transcript);

  return transcript;
};

console.log("cwd:", process.cwd());
console.log("__dirname:", __dirname);
