"use client";
import React from "react";
import HeaderWithBack from "@/components/HeaderwithBack";
import SavingsForm from "@/components/savings/SavingsForm";
import { useRouter } from "next/navigation";

export default function MonieLockCreatePage() {
  const router = useRouter();

  return (
    <div className="px-4 pb-6 pt-8">
      <HeaderWithBack
        title="Monie Target"
        subtitle="Make a target"
      />
      <SavingsForm
        savingsType="monie-target"
        apiEndpoint="/api/savings/monie-Target"
        
      />
    </div>
  );
}
