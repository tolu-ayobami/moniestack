"use client";

import { FiMessageSquare } from "react-icons/fi";
import Image from "next/image";

export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between px-4 bg-white pt-4 py-2 md:py-6">
      
      <div className="flex items-center gap-3">
        <Image
          src="/icons/avater.svg"
          alt="avatar"
          width={40}
          height={40}
          className="rounded-full"
        />
        <div className="flex flex-col">
          <p className="font-bold text-[#0D1227] text-base">Hi Tolu Ayobami</p>
        </div>
      </div>

      <button  data-testid="message" className="p-2  hover:bg-gray-200 transition">
        <Image src="/icons/message.svg" alt="message" width={30} height={30} />
      </button>

    </div>
  );
}
