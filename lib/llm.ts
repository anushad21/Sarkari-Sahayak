import fs from "fs";
import path from "path";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

/**
 * Helper to safely retrieve SARVAM_API_KEY from process.env,
 * falling back to reading .env file if running in local Node environments.
 */
function getSarvamApiKey(): string {
  if (process.env.SARVAM_API_KEY) {
    return process.env.SARVAM_API_KEY.trim();
  }

  try {
    const envPath = path.resolve(process.cwd(), ".env");
    if (fs.existsSync(envPath)) {
      const fileData = fs.readFileSync(envPath, "utf-8");
      for (const line of fileData.split("\n")) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
          const [key, ...vals] = trimmed.split("=");
          if (key.trim() === "SARVAM_API_KEY") {
            const val = vals.join("=").trim().replace(/^['"]|['"]$/g, "");
            if (val) return val;
          }
        }
      }
    }
  } catch (err) {
    console.warn("Could not read .env file directly:", err);
  }

  throw new Error(
    "SARVAM_API_KEY is not configured. Please set SARVAM_API_KEY in your environment variables or .env file."
  );
}

/**
 * Single function calling the LLM provider.
 * Easily swappable with another model or provider.
 */
export async function callLLM(
  messages: ChatMessage[],
  temperature: number = 0.1
): Promise<string> {
  const apiKey = getSarvamApiKey();

  // Try sarvam-105b-conversations first (optimized for low-latency chat and direct JSON completion)
  // Fall back to sarvam-105b with low reasoning effort if needed
  const models = ["sarvam-105b-conversations", "sarvam-105b"];
  let lastError: Error | null = null;

  for (const model of models) {
    try {
      const payload: Record<string, unknown> = {
        model,
        messages,
        temperature,
      };

      if (model === "sarvam-105b") {
        payload.reasoning_effort = "low";
        payload.max_tokens = 4096;
      }

      const response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": apiKey,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API error (${response.status}) on ${model}: ${errText}`);
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;

      if (content && typeof content === "string") {
        return content;
      }
    } catch (err) {
      console.warn(`Attempt with ${model} failed:`, err);
      lastError = err as Error;
    }
  }

  throw lastError || new Error("Failed to get response from Sarvam AI.");
}
