import { PromptInput, Welcome } from "./_components";

const Page = () => (
  <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
    <Welcome>
      <PromptInput mode="chat" />
    </Welcome>
  </main>
);

export default Page;
