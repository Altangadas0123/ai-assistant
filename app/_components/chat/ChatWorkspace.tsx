"use client";

import { useState } from "react";
import { Chatting, type ChatMessage } from "./components/Chatting";
import { PromptInput } from "./PromptInput";
import { Welcome } from "./Welcome";

type ChatWorkspaceProps = {
  mode: "chat" | "image";
};

export const ChatWorkspace = ({ mode }: ChatWorkspaceProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const hasMessages = messages.length > 0;

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const history: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) throw new Error("request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }

      if (!answer) throw new Error("empty answer");
    } catch {
      setMessages(messages);
      setError("Алдаа гарлаа. Terminal-аа шалгана уу.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between px-5 py-8 sm:px-8">
      {!hasMessages ? (
        <div className="flex flex-1 flex-col justify-center">
          <Welcome />
          <div className="mt-8">
            <PromptInput
              mode={mode}
              disabled={loading}
              error={error}
              onSend={handleSend}
            />
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto pb-6">
            <Chatting messages={messages} loading={loading} />
          </div>
          <div className="sticky bottom-0 bg-[#091414]/95 pt-3 backdrop-blur">
            <PromptInput
              mode={mode}
              disabled={loading}
              error={error}
              onSend={handleSend}
            />
          </div>
        </>
      )}
    </div>
  );
};