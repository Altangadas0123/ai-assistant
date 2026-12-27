import type { PropsWithChildren } from "react";
import { Chatting } from "./components/Chatting";

export const Welcome = ({ children }: PropsWithChildren) => (
  <section className="mx-auto flex min-h-full w-full max-w-4xl flex-col justify-center px-5 py-10 sm:px-8">
    <div className="mx-auto w-full max-w-3xl">
      <p className="mb-4 text-sm font-medium text-teal-300">Your AI assistant</p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
        A good place to <span className="text-teal-300">start.</span>
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-zinc-400">
        Write down an idea or question. Chat is currently unavailable, and drafts clear when you leave this page.
      </p>
      {/* <Chatting />
      <div className="mt-8">{children}</div> */}
    </div>
  </section>
);
