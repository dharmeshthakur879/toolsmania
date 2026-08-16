import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Lazy initialize Gemini client
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Check AI status
app.get("/api/ai/status", (_req, res) => {
  const isConfigured = Boolean(process.env.GEMINI_API_KEY);
  res.json({ configured: isConfigured, model: "gemini-3.7-flash" });
});

// AI Generation Endpoint
app.post("/api/ai/generate", async (req, res) => {
  try {
    const { prompt, systemInstruction, toolId, temperature = 0.7, model = "gemini-3.7-flash" } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "A valid prompt string is required." });
    }

    const ai = getGenAI();
    if (!ai) {
      return res.status(503).json({
        error: "AI service is not configured. Please ensure GEMINI_API_KEY is configured in your project settings.",
        configured: false,
      });
    }

    const config: Record<string, any> = {
      temperature: Math.min(Math.max(Number(temperature) || 0.7, 0), 1),
    };

    if (systemInstruction && typeof systemInstruction === "string") {
      config.systemInstruction = systemInstruction;
    }

    const response = await ai.models.generateContent({
      model: model || "gemini-3.7-flash",
      contents: prompt,
      config,
    });

    const resultText = response.text || "";

    res.json({
      success: true,
      result: resultText,
      toolId: toolId || "custom",
    });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to process AI request. Please try again.",
    });
  }
});

// AI Multi-Turn Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages, systemInstruction, temperature = 0.7 } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGenAI();
    if (!ai) {
      return res.status(503).json({
        error: "AI service is not configured. Please ensure GEMINI_API_KEY is configured in your project settings.",
        configured: false,
      });
    }

    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : m.role || "user",
      parts: [{ text: String(m.text || m.content || "") }],
    }));

    const config: Record<string, any> = {
      temperature: Math.min(Math.max(Number(temperature) || 0.7, 0), 1),
    };

    if (systemInstruction && typeof systemInstruction === "string") {
      config.systemInstruction = systemInstruction;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config,
    });

    res.json({
      success: true,
      reply: response.text || "",
    });
  } catch (error: any) {
    console.error("AI Chat Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to process chat message. Please try again.",
    });
  }
});

// AI Multimodal (Image / Document OCR & Analysis)
app.post("/api/ai/multimodal", async (req, res) => {
  try {
    const { prompt, fileBase64, mimeType = "image/jpeg", systemInstruction } = req.body;

    if (!fileBase64 || typeof fileBase64 !== "string") {
      return res.status(400).json({ error: "File data (base64) is required." });
    }

    const ai = getGenAI();
    if (!ai) {
      return res.status(503).json({
        error: "AI service is not configured. Please ensure GEMINI_API_KEY is configured in your project settings.",
        configured: false,
      });
    }

    // Strip data url prefix if present
    const rawBase64 = fileBase64.replace(/^data:[^;]+;base64,/, "");

    const contents = [
      {
        inlineData: {
          mimeType,
          data: rawBase64,
        },
      },
      {
        text: prompt || "Analyze this document/image thoroughly, extract all readable text, key insights, structure, and summary.",
      },
    ];

    const config: Record<string, any> = {
      temperature: 0.2,
    };
    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config,
    });

    res.json({
      success: true,
      result: response.text || "",
    });
  } catch (error: any) {
    console.error("AI Multimodal Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to process multimodal document/image analysis.",
    });
  }
});

// Live SEO URL Fetcher Proxy (CORS-safe for on-page audits)
app.post("/api/seo/fetch-url", async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "A valid URL string is required." });
    }

    const trimmedUrl = url.trim();
    if (!trimmedUrl.startsWith("http://") && !trimmedUrl.startsWith("https://")) {
      return res.status(400).json({ error: "URL must begin with http:// or https://" });
    }

    const startTime = Date.now();
    const response = await fetch(trimmedUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ToolsManiaSeoBot/1.0; +https://toolsmania.com/bot)",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
    });

    const responseTimeMs = Date.now() - startTime;
    const contentType = response.headers.get("content-type") || "";
    const html = await response.text();

    res.json({
      success: true,
      url: response.url,
      status: response.status,
      statusText: response.statusText,
      contentType,
      responseTimeMs,
      html,
    });
  } catch (error: any) {
    console.error("SEO URL Fetch Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to fetch target URL for SEO analysis.",
    });
  }
});

// Start Express Server with Vite middleware
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ToolsMania server active on http://0.0.0.0:${PORT}`);
  });
}

start();
