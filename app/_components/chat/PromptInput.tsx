//app/_components/chat/PromptInput.tsx

"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState, type FormEvent } from "react";
import { ArrowUp, Image as ImageIcon, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

type PromptInputProps = {
  mode: "chat" | "image";
};
type Message = { role: "user" | "assistant"; content: string };

export const PromptInput = ({ mode }: PromptInputProps) => {
  const [messages, setMessages] = useState<Message[]>([]); 
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); 
    const history: Message[] = [...messages, { role: "user", content: prompt }];

    setMessages([...history, { role: "assistant", content: "" }]);
    setPrompt("");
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
      setPrompt(prompt);
      setError("Алдаа гарлаа. Terminal-аа шалгана уу.");
    } finally {
      setLoading(false);
    }

  }


  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>



        



        <form onSubmit={handleSubmit} action="">
          <Textarea
            id={`${mode}-draft`}
            className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
            placeholder={mode === "image" ? "Describe an image…" : "Write a draft…"}
            value={prompt}
            maxLength={8000}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <div className="flex justify-between items-center gap-2 px-1 pt-2 text-xs text-zinc-400">
            <div className="flex items-center gap-2 px-1 pt-2 text-xs text-zinc-400">
              <ModeIcon className="shrink-0 text-teal-300" size={16} />
              <span>{mode === "image" ? "Image generation" : "Chat"} is unavailable. Drafts stay on this page.</span>
            </div>
            
            <Button 
              type="submit"
              disabled={!prompt.trim()}
              className="bg-[#0d250f] hover:bg-[#23432e]"><ArrowUp />Generate
            </Button>
          </div>
        </form>
        
      </div>
    </div>
  );
};
