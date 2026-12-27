import { Orbit } from "lucide-react";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChattingProps = {
  messages: ChatMessage[];
  loading: boolean;
};

export const Chatting = ({ messages, loading }: ChattingProps) => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      {messages.map((msg, idx) => {
        const isUser = msg.role === "user";
        const isLastAssistant = !isUser && idx === messages.length - 1;

        if (isUser) {
          return (
            <div key={idx} className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl border border-teal-500/20 bg-[#12332d] px-4 py-3 text-sm leading-relaxed text-zinc-100 whitespace-pre-wrap">
                {msg.content}
              </div>
            </div>
          );
        }

        return (
          <div key={idx} className="flex items-start gap-3">
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-teal-400/30 bg-[#0f2622] text-teal-300">
              <Orbit className="size-4" />
            </div>
            <div className="min-w-0 flex-1 text-sm leading-7 text-zinc-200 whitespace-pre-wrap">
              {msg.content || (loading && isLastAssistant ? "Thinking..." : "")}
            </div>
          </div>
        );
      })}
    </div>
  );
};