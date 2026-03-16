import { SarvamAIClient } from "sarvamai";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();



export async function transcribeAudio(path: string) {
  const client = new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAMAI_API_KEY || "",
  });

  const buffer = fs.readFileSync(path);
  const mimeType = path.endsWith(".mp3") ? "audio/mpeg" : "audio/wav";
  const file = new File([buffer], path.split("/").pop() || "audio", {
    type: mimeType,
  });

  const response = await client.speechToText.transcribe(file, {
    model: "saaras:v3",
    mode: "transcribe", // default mode
  });

  console.log(response);
}


