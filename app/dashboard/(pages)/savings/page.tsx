"use client";
import React, { useState } from "react";
import BalanceCard from "@/components/savings/cards/SavingsBalancecard"
import { challenges, savingTypes } from "@/utils/savingsdata";
import SavingsTypeCard from "@/components/savings/cards/SavingsTypeCard"
import SavingsChallenges from "@/components/savings/SavingsChallenge";

export default function SavingsHome() {
  const [showAmount, setShowAmount] = useState<Record<number, boolean>>({});

  const toggleShow = (id: number) => {
    setShowAmount((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col gap-6 px-4 pb-20">

      <BalanceCard title="Savings Account" amount={1000000} loading={false} backgroundImage="/images/wave.png" />

      <SavingsChallenges challenges={challenges} />

      <div className="mt-10">
        <p className="font-poppins font-semibold text-[#858CA0] mb-3">Saving Types</p>
        {savingTypes.map((type) => (
          <SavingsTypeCard
            key={type.id}
            id={type.id}
            title={type.title}
            bgColor={type.bgColor}
            borderColor={type.borderColor}
            rate={type.rate}
            rateBg={type.rateBg}
            amountSaved={type.amountSaved}
            interestEarned={type.interestEarned}
            showAmount={!!showAmount[type.id]}
            toggleShow={toggleShow}
            link={`/dashboard/savings/${type.title}`}
          />
        ))}
      </div>
      
    </div>
  );
}
