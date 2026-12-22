import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
// import { ClerkProvider } from "@clerk/nextjs";
// import { AppHeader, SignInWelcome } from "./_components";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "Chat with your AI assistant and generate images.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-[#091414] font-sans text-zinc-100 antialiased scheme-dark">{children}</body>
    </html>
  );
};

export default RootLayout;
