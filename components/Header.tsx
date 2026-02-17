"use client";
import { MessagesSquare } from "lucide-react";
import { FiMessageSquare } from "react-icons/fi";
import Image from "next/image";

export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between px-4 bg-background  border-border pt-4 py-2 md:py-6">

      <div className="flex items-center gap-3">
        <Image
          src="/icons/avater.svg"
          alt="avatar"
          width={40}
          height={40}
          className="rounded-full"
        />
        <div className="flex flex-col">
          <p className="font-bold text-foreground text-base">Hi Tolu Ayobami</p>
        </div>
      </div>

      <div className="text-foreground bg-background border-border">
        <button data-testid="message" className="p-2  hover:bg-background transition">
          <MessagesSquare size={20} className="text-card-foreground" />
        </button>
      </div>

    </div>
  );
}
