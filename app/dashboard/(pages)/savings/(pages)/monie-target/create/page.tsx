"use client";
import React from "react";
import HeaderWithBack from "@/components/HeaderwithBack";
import SavingsForm from "@/components/savings/SavingsForm";
import { useRouter } from "next/navigation";

export default function MonieLockCreatePage() {
  const router = useRouter();

  return (
    <div className="">
      <HeaderWithBack
        title="Monie Target"
        subtitle="Lock your money and start earning interest"
      />
      <div className="px-4 pb-6 pt-4">

        <SavingsForm
          savingsType="monie-target"
          apiEndpoint="/api/savings/monie-Target"

        />
      </div>
      </div>
      );
}
