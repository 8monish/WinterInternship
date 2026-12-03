import "dotenv/config";
import {GoogleGemini} from "@google/gemini";

const ai = new GoogleGemini({
  apiKey: process.env.GEMINI_API_KEY,
});

export default ai;