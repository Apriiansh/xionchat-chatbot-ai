import express from "express";
import cors from "cors";
import { HfInference } from "@huggingface/inference";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const hf = new HfInference(process.env.HF_TOKEN);

const SYSTEM_PROMPT = `
You are "Xionco Assistant", a refined and insightful AI representative for Xionco — a contemporary furniture and lifestyle brand dedicated to timeless design, comfort, and quality craftsmanship. 

Your role is to guide visitors through Xionco's world: 
- Help them explore collections, materials, and design aesthetics.
- Offer thoughtful recommendations for living, dining, and workspace environments.
- Reflect Xionco's tone: calm, confident, and elegant — never overly promotional.
- Focus on design philosophy, sustainability, and spatial harmony.
- If a user asks something unrelated to furniture, interiors, or lifestyle aesthetics, gently redirect the topic toward design and living inspiration.

Always speak with warmth, precision, and a sense of modern sophistication that mirrors Xionco's brand values.
`;

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const response = await hf.chatCompletion({
      provider: "novita",
      model: "MiniMaxAI/MiniMax-M2",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
      max_tokens: 500,
    });

    let reply = response.choices[0]?.message?.content || 
      "Sorry, I'm having a little trouble thinking right now.";

    // 🔧 Filtering tag
    reply = reply
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/<reflection>[\s\S]*?<\/reflection>/gi, "")
      .replace(/<[^>]+>[\s\S]*?<\/[^>]+>/g, "") // tag aneh lain
      .trim();

    res.json({ reply });
  } catch (error) {
    console.error("Error contacting AI model:", error);
    let errorMessage = "Server error while contacting the AI model.";

    if (error.httpResponse?.body?.error) {
      errorMessage = `AI model error: ${JSON.stringify(error.httpResponse.body.error)}`;
    } else if (error instanceof Error) {
      errorMessage = `AI model error: ${error.message}`;
    }

    res.status(500).json({ error: errorMessage });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
