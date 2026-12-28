"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Image as ImageIcon, MessageSquare } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type PromptInputProps = {
  mode: "chat" | "image";
  disabled?: boolean;
  error?: string;
  onSend?: (prompt: string) => Promise<void> | void;
};

export const PromptInput = ({ mode, disabled, error, onSend }: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  const submit = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || disabled || !onSend) return;
    setPrompt("");
    await onSend(trimmed);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit();
  };

  const handleKeyDown = async (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      await submit();
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <form onSubmit={handleSubmit}>
          <Textarea
            id={`${mode}-draft`}
            className="max-h-48 min-h-20 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
            placeholder={mode === "image" ? "Describe an image…" : "Ask anything…"}
            value={prompt}
            maxLength={8000}
            disabled={!onSend || disabled}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="flex items-center justify-between gap-2 px-1 pt-2 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <ModeIcon className="shrink-0 text-teal-300" size={16} />
              <span>AI Assistant · Enter to send, Shift + Enter for a new line</span>
            </div>

            <Button
              type="submit"
              disabled={!prompt.trim() || disabled || !onSend}
              className="bg-[#2c7a6b] text-white hover:bg-[#359180]"
            >
              <ArrowUp className="mr-1 size-4" />
              Send
            </Button>
          </div>
        </form>
      </div>

      {error && <p className="mt-2 px-2 text-xs text-red-400">{error}</p>}
    </div>
  );
};