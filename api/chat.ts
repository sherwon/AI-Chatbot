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
        res.status(500).json({ error: "API key not configured" });
        return;
      }

      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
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

      const data = (await response.json()) as OpenRouterResponse;
      const answer =
        data?.choices?.[0]?.message?.content ||
        "Sorry, I couldn't find the info.";

      res.json({ answer });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error contacting OpenRouter API" });
    }
  }
);

export default app;
