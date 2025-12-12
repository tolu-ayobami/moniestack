"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type TopNavProps = {
  hideBack?: boolean;
  skipTo?: string;
  showSkip?: boolean;
};

export default function TopNav({
  hideBack = false,
  skipTo = "/login",
  showSkip = true
}: TopNavProps) {

  const router = useRouter();

  return (
    <div className="flex justify-between items-center w-full">
  
      {!hideBack ? (
        <ArrowLeft
          className="w-6 h-6 text-black cursor-pointer"
          onClick={() => router.back()}
          data-testid="back-btn"
        />
      ) : (
        <div />  
      )}

      {showSkip && (
        <Link href={skipTo} data-testid="skip-btn">
          <p className="text-sm font-semibold cursor-pointer">Skip</p>
        </Link>
      )}
    </div>
  );
}
