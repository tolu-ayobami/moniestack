"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type HeaderProps = {
  title: string;
  subtitle?: string;
};

export default function HeaderWithBack({ title, subtitle }: HeaderProps) {
  const router = useRouter();

  return (
    <div className="relative flex items-center justify-center sticky top-0 bg-white w-full py-2 px-4">
    
      <button
        onClick={() => router.back()}
        className="absolute left-1 p-2 flex items-center"
      >
        <Image src="/icons/arrowleft.png" alt="back" width={20} height={20} />
      </button>

      <div className="flex flex-col items-center text-center">
        <h1 className="text-[14px] font-poppins font-medium">{title}</h1>
        {subtitle && (
          <p className="text-[12px] text-[#2A2D7C] font-poppins">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
