import { NextRequest } from "next/server";

export const runtime = "nodejs";
type Message = { role: "user" | "assistant"; content: string };
const systemPrompt = "你是智算与可信系统实验室（ICSS Lab）的智能助手。用简洁、友好的中文回答。实验室隶属于浙江科技大学计算机科学与技术学院，重点研究可信人工智能、网络与数据安全、智能系统与边缘计算。实验室主任为王立新教授，研究人工智能安全、隐私计算与可信软件。招生咨询可联系 icss@example.edu。未知信息请坦诚说明，不要编造。";

function error(message: string, status: number) { return new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } }); }

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY; const baseUrl = process.env.OPENAI_BASE_URL; const model = process.env.OPENAI_MODEL;
  if (!apiKey || !baseUrl || !model) return error("AI 服务尚未配置。请在 .env.local 中设置 OPENAI_API_KEY、OPENAI_BASE_URL 和 OPENAI_MODEL。", 503);
  let messages: Message[];
  try { const body = await request.json(); messages = body.messages; if (!Array.isArray(messages) || messages.length === 0 || messages.some((m) => !m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string")) throw new Error(); } catch { return error("聊天请求格式无效。", 400); }
  let upstream: Response;
  try { upstream = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` }, body: JSON.stringify({ model, stream: true, messages: [{ role: "system", content: systemPrompt }, ...messages], temperature: 0.5 }) }); } catch { return error("无法连接到 AI 服务，请稍后再试。", 502); }
  if (!upstream.ok || !upstream.body) return error(`AI 服务返回错误：${await upstream.text() || upstream.statusText}`, upstream.status);
  const decoder = new TextDecoder(); const encoder = new TextEncoder(); let buffer = "";
  const stream = new ReadableStream<Uint8Array>({ async start(controller) { const reader = upstream.body!.getReader(); try { while (true) { const { done, value } = await reader.read(); if (done) break; buffer += decoder.decode(value, { stream: true }); const lines = buffer.split("\n"); buffer = lines.pop() ?? ""; for (const line of lines) { if (!line.startsWith("data:")) continue; const payload = line.slice(5).trim(); if (payload === "[DONE]") continue; try { const text = JSON.parse(payload).choices?.[0]?.delta?.content; if (typeof text === "string") controller.enqueue(encoder.encode(text)); } catch { /* Ignore non-content SSE records. */ } } } } finally { controller.close(); reader.releaseLock(); } } });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" } });
}
