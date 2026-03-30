import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 4000;
const envFromFile = readLocalEnv(path.join(__dirname, ".env.local"));
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || envFromFile.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || envFromFile.GEMINI_MODEL || "gemini-2.5-flash";

function readLocalEnv(filePath) {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return raw.split(/\r?\n/).reduce((acc, line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return acc;
      const separatorIndex = trimmed.indexOf("=");
      if (separatorIndex < 0) return acc;
      const key = trimmed.slice(0, separatorIndex).trim();
      const value = trimmed.slice(separatorIndex + 1).trim();
      acc[key] = value.replace(/^['\"]|['\"]$/g, "");
      return acc;
    }, {});
  } catch {
    return {};
  }
}

const sendJson = (response, statusCode, payload) => {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  response.end(JSON.stringify(payload));
};

async function generateGeminiReply({ prompt, history = [], context = [] }) {
  if (!GEMINI_API_KEY) {
    return "Chatbot Gemini chưa được cấu hình API key ở backend.";
  }

  const knowledgeBlock = Array.isArray(context) && context.length > 0
    ? context
        .slice(0, 8)
        .map((doc, index) => `${index + 1}. ${doc.title} | ${doc.school} | ${doc.category} | ${doc.summary}`)
        .join("\n")
    : "Không có tài liệu ngữ cảnh được gửi lên.";

  const contents = [];
  const systemPrompt = [
    "Bạn là chatbot AI của EduShare.",
    "Nhiệm vụ: trả lời ngắn gọn, thân thiện, ưu tiên hỗ trợ tìm tài liệu, hướng dẫn đăng tải, bình luận và dùng hệ thống.",
    "Nếu câu hỏi liên quan tài liệu, ưu tiên gợi ý dựa trên danh sách tài liệu ngữ cảnh dưới đây.",
    "Nếu không chắc, nói rõ giới hạn thay vì bịa.",
    "Danh sách tài liệu hiện có:",
    knowledgeBlock,
  ].join("\n");

  contents.push({
    role: "user",
    parts: [{ text: systemPrompt }],
  });

  history.slice(-6).forEach((message) => {
    contents.push({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    });
  });

  contents.push({
    role: "user",
    parts: [{ text: prompt }],
  });

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({ contents }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini error ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  return (
    data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim() || "Mình chưa tạo được phản hồi phù hợp từ Gemini."
  );
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    response.end();
    return;
  }

  if (request.url === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      service: "nndmst-backend",
      model: GEMINI_MODEL,
      geminiConfigured: Boolean(GEMINI_API_KEY),
    });
    return;
  }

  if (request.url === "/api/chatbot" && request.method === "POST") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", async () => {
      try {
        const parsed = JSON.parse(body || "{}");
        const prompt = String(parsed.prompt || "").trim();
        const history = Array.isArray(parsed.history) ? parsed.history : [];
        const context = Array.isArray(parsed.context) ? parsed.context : [];

        if (!prompt) {
          sendJson(response, 400, {
            ok: false,
            message: "Prompt is required.",
          });
          return;
        }

        const reply = await generateGeminiReply({ prompt, history, context });
        sendJson(response, 200, { ok: true, reply });
      } catch (error) {
        sendJson(response, 500, {
          ok: false,
          message: error instanceof Error ? error.message : "Gemini request failed.",
        });
      }
    });
    return;
  }

  sendJson(response, 404, {
    ok: false,
    message: "Route not found.",
  });
});

server.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
