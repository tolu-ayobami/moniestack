"use client";
import React from "react";

type Props = {
  active: number; 
  total?: number;
};

export default function ProgressBar({ active, total = 3 }: Props) {
  return (
    <div className="flex w-full gap-4">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-2 flex-1 rounded border ${
            i < active
              ? "bg-[#2A2D7C] border-[#2A2D7C]"     
              : "bg-white border-[#2A2D7C]"         
          }`}
        />
      ))}
    </div>
  );
}
