import { useCallback, useState, useRef, useEffect } from "react";
import { useUapClient } from "../hooks/useUapClient";
import ButtonBar from "./ButtonBar";
import type { UAPEvent } from "@uap/protocol";

export default function ChatPanel() {
  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onEvent = useCallback((ev: UAPEvent) => {
    const name = ev.name || "event";
    const text = ev.payload?.content || JSON.stringify(ev.payload);
    setMessages((prev) => [...prev, { role: name, text }]);
  }, []);

  const { send, ready } = useUapClient(onEvent);

  const [input, setInput] = useState("");

  const onSend = () => {
    if (!input.trim()) return;

    const ev: UAPEvent = {
      type: "agent",
      name: "summarize",
      routing: { from: "ui", to: "lc" },
      payload: { text: input }
    };

    send(ev);
    setMessages((prev) => [...prev, { role: "you", text: input }]);
    setInput("");
  };

  return (
    <div className="w-[600px] h-[80vh] bg-white rounded shadow p-4 flex flex-col">
      <div className="text-sm text-gray-500 mb-2">
        WS: {ready ? "connected" : "connecting..."}
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 border p-2 rounded bg-gray-50">
        {messages.map((m, i) => (
          <div key={i}>
            <span className="font-medium">{m.role}: </span>
            <span>{m.text}</span>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <ButtonBar send={send} />

      <div className="flex gap-2 mt-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 rounded border px-2 py-1"
          placeholder="Type message to LangChain agent…"
        />
        <button
          onClick={onSend}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
