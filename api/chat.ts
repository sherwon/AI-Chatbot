import express, { Request, Response } from "express";
import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

// Type definitions for OpenRouter API
interface OpenRouterMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
}

interface OpenRouterChoice {
  message?: {
    content?: string;
  };
}

interface OpenRouterResponse {
  choices?: OpenRouterChoice[];
  error?: {
    message?: string;
    code?: number;
  };
}

interface ChatRequestBody {
  question: string;
}

interface ChatResponseBody {
  answer: string;
}

interface ErrorResponseBody {
  error: string;
}

const app = express();
app.use(express.json());

// Read resume once
const resumePath = path.join(process.cwd(), "data", "resume.txt");
const resumeText = fs.readFileSync(resumePath, "utf-8");

app.post(
  "/api/chat",
  async (
    req: Request<{}, ChatResponseBody | ErrorResponseBody, ChatRequestBody>,
    res: Response<ChatResponseBody | ErrorResponseBody>
  ): Promise<void> => {
    const { question } = req.body;

    if (!question) {
      res.status(400).json({ error: "Question is required" });
      return;
    }

    const prompt = `
    You are Sherwin Sayo's professional assistant. Use the resume information below to answer the recruiter's question accurately.

    Resume Data:
    ${resumeText}

    Recruiter Question:
    ${question}
    `;

    try {
      const apiKey = process.env.OPENROUTER_API_KEY;

      if (!apiKey) {
        console.error("❌ API key not configured in environment variables");
        res.status(500).json({ error: "API key not configured" });
        return;
      }

      console.log("📤 Sending request to OpenRouter API...");
      console.log("Model:", "deepseek/deepseek-r1-0528:free");
      console.log("Question:", question);

      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "https://sherwin-ai-chatbot.vercel.app",
            "X-Title": "Sherwin AI Resume Chatbot",
          },
          body: JSON.stringify({
            model: "deepseek/deepseek-r1-0528:free",
            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
          } as OpenRouterRequest),
        }
      );

      console.log("📥 Response status:", response.status, response.statusText);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ OpenRouter API error:", errorText);
        res.status(500).json({
          error: `OpenRouter API error: ${response.status} - ${errorText}`
        });
        return;
      }

      const data = (await response.json()) as OpenRouterResponse;
      console.log("📦 Full API response:", JSON.stringify(data, null, 2));

      // Check for API-level errors
      if (data.error) {
        console.error("❌ OpenRouter returned error:", data.error);
        res.status(500).json({
          error: `OpenRouter error: ${data.error.message || "Unknown error"}`
        });
        return;
      }

      // Extract answer with detailed logging
      if (!data.choices || data.choices.length === 0) {
        console.error("❌ No choices in response");
        res.status(500).json({ error: "No response from AI model" });
        return;
      }

      const messageContent = data.choices[0]?.message?.content;

      if (!messageContent) {
        console.error("❌ No content in message");
        res.status(500).json({ error: "Empty response from AI model" });
        return;
      }

      console.log("✅ Successfully generated answer");
      res.json({ answer: messageContent });
    } catch (error) {
      console.error("❌ Unexpected error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      res.status(500).json({
        error: `Error contacting OpenRouter API: ${errorMessage}`
      });
    }
  }
);

export default app;
