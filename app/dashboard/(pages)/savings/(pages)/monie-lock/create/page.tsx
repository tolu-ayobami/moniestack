"use client";
import React from "react";
import HeaderWithBack from "@/components/HeaderwithBack";
import SavingsForm from "@/components/savings/SavingsForm";
import { useRouter } from "next/navigation";

export default function MonieLockCreatePage() {
  const router = useRouter();

  return (
    <div className="px-4 pb-6 pt-6">
      <HeaderWithBack
        title="Monie Lock"
        subtitle="Lock your money and start earning interest"
      />
      <SavingsForm
        savingsType="monie-lock"
        apiEndpoint="/api/savings/monie-lock"
        
      />
    </div>
  );
}
