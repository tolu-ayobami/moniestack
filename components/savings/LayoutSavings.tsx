"use client";
import React, { ReactNode } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type Props = {
  children: ReactNode;
  floatingButtonLink?: string; 
};

export default function LayoutWithSavings({ children, floatingButtonLink }: Props) {
  const router = useRouter();

  return (
    <div className="relative min-h-screen flex flex-col gap-6 px-4 pb-24">
      {children}

      {floatingButtonLink && (
        <button
          onClick={() => router.push(floatingButtonLink)}
          className="fixed bottom-24 right-5 bg-[#14AE5C] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition"
        >
          <Image src="/icons/plus.svg" alt="add" width={28} height={28} />
        </button>
      )}
    </div>
  );
}
