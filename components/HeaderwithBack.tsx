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
    <div className="relative flex items-center justify-center bg-white sticky top-0 w-full py-2 pt-4 z-50">
  
      <button
        onClick={() => router.back()}
        className="absolute left-1 p-2 flex items-center"
      >
        <Image src="/icons/arrowleft.png" alt="back" width={20} height={20} />
      </button>

      <div className="flex flex-col flex-wrap items-center  text-center">
        <h1 className="text-[14px] font-poppins font-medium">{title}</h1>
        {subtitle && (
          <p className="text-[10px] text-[#2A2D7C] flex flex-wrap font-poppins">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
