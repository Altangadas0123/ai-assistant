import type { PropsWithChildren } from "react";
import { Image as ImageIcon } from "lucide-react";

export const ImagePageContent = ({ children }: PropsWithChildren) => (
  <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
    <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
      <section className="space-y-5">
        <div>
          <p className="text-sm font-medium text-teal-300">Image studio</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
          <p className="mt-3 max-w-lg leading-7 text-zinc-400">Draft a description of a scene, subject, or style.</p>
        </div>
        {children}
      </section>
      <section className="min-w-0 space-y-4">
        <h2 className="text-lg font-semibold">Current image</h2>
        <div className="grid min-h-80 place-items-center rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]">
          <div className="max-w-sm space-y-3 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
              <ImageIcon className="text-teal-300" size={22} />
            </div>
            <p className="font-medium text-zinc-200">No image available</p>
            <p className="text-sm leading-6 text-zinc-500">Image generation is currently unavailable.</p>
          </div>
        </div>
      </section>
    </div>
  </main>
);
