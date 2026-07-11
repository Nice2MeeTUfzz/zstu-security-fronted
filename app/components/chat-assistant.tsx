"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };
const initialMessage: ChatMessage = { role: "assistant", content: "你好！我是智算与可信系统实验室的 AI 助手。无论是研究方向、招生信息还是加入方式，我都很乐意为你介绍。" };
const quickQuestions = ["实验室研究什么？", "如何申请加入？", "有哪些老师？"];

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" }); }, [messages, loading]);
  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const history = [...messages, { role: "user" as const, content }];
    setMessages(history); setInput(""); setLoading(true);
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history }) });
      if (!response.ok || !response.body) throw new Error(await response.text() || "AI 服务暂时不可用。");
      const reader = response.body.getReader(); const decoder = new TextDecoder();
      setMessages((current) => [...current, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((current) => {
          const previous = current.at(-1);
          if (!previous || previous.role !== "assistant") return current;
          return [...current.slice(0, -1), { role: "assistant", content: previous.content + chunk }];
        });
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : "未知错误";
      setMessages((current) => [...current, { role: "assistant", content: `抱歉，本次连接失败：${detail} 请稍后重试，或联系实验室邮箱 icss@example.edu。` }]);
    } finally { setLoading(false); }
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void sendMessage(input); }
  return <><button className="chat-fab" onClick={() => setOpen(true)} aria-label="打开实验室 AI 助手"><span>✦</span> 实验室 AI</button><section className={`chat-panel ${open ? "show" : ""}`} id="lab-ai" aria-hidden={!open}><header><div className="ai-avatar">✦</div><div><b>ICSS 智能助手</b><small><i /> 在线 · 为你答疑</small></div><button onClick={() => setOpen(false)} aria-label="关闭对话框">×</button></header><div className="chat-body" ref={bodyRef}>{messages.map((message, index) => <div className={`message ${message.role === "user" ? "user" : "bot"}`} key={`${message.role}-${index}`}>{message.content || "正在思考…"}{index === 0 && <div className="quick-questions">{quickQuestions.map((question) => <button key={question} onClick={() => void sendMessage(question)}>{question}</button>)}</div>}</div>)}{loading && <div className="typing">AI 正在生成回复…</div>}</div><form className="chat-form" onSubmit={onSubmit}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="输入你想了解的问题…" autoComplete="off" disabled={loading} /><button disabled={loading} aria-label="发送消息">↑</button></form></section></>;
}
