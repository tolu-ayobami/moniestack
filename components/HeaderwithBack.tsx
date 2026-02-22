"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";

type HeaderProps = {
  title: string;
  subtitle?: string;
};

export default function HeaderWithBack({ title, subtitle }: HeaderProps) {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-50  border-b border-border flex items-center justify-between px-4 bg-background/80 backdrop-blur-md mt-2  py-2 md:py-4">
      <div className="flex-1 flex items-center">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 rounded-full hover:bg-black/5 active:bg-black/10 transition-colors"
          aria-label="Go back"
        >
          <IoArrowBack size={22} className="text-foreground" />
        </button>
      </div>

      <div className="flex-[2] flex flex-col items-center text-center">
        <h1 className="text-base font-bold text-foreground leading-tight">{title}</h1>
        {subtitle && (
          <p className="text-[11px] text-muted-foreground font-medium">{subtitle}</p>
        )}
      </div>

      <div className="flex-1"></div>
    </div>
  );
}
