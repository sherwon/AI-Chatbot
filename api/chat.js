import express from "express";
import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

// Read resume once
const resumePath = path.join(process.cwd(), "data", "resume.txt");
const resumeText = fs.readFileSync(resumePath, "utf-8");

app.post("/api/chat", async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "Question is required" });

  const prompt = `
    You are Sherwin Sayo’s professional assistant. Use the resume information below to answer the recruiter’s question accurately.

    Resume Data:
    ${resumeText}

    Recruiter Question:
    ${question}
    `;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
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
        }),
      }
    );

    const data = await response.json();
    const answer =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn’t find the info.";
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error contacting OpenRouter API" });
  }
});

export default app;
