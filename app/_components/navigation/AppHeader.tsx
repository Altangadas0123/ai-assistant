"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Image as ImageIcon, MessageSquare, Orbit } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Chat", icon: MessageSquare },
  { href: "/generate-image", label: "Images", icon: ImageIcon },
] as const;

export const AppHeader = () => {
  const pathname = usePathname();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-sidebar px-4 sm:px-6">
      <Link className="flex shrink-0 items-center gap-2 font-semibold" href="/">
        <Orbit className="size-5 text-teal-300" strokeWidth={2} />
        <span className="hidden sm:inline">AI Assistant</span>
      </Link>

      <nav className="flex items-center gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          
          return (
            <Link
              key={href}
              href={href}
              title={label}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/10 ${active ? "bg-white/10 text-teal-200" : "text-zinc-300"}`}
            >
              <Icon size={17} />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-sm text-zinc-300 sm:inline">My account</span>
        {/* auth button end bichigdene
        <UserButton /> */}
        <UserButton />
      </div>
    </header>
  );
};
