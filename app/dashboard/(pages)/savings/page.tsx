"use client";
import React, { useState } from "react";
import BalanceCard from "@/components/savings/cards/SavingsBalancecard"
import { challenges, savingTypes } from "@/utils/savingsdata";
import SavingsTypeCard from "@/components/savings/cards/SavingsTypeCard"
import SavingsChallenges from "@/components/savings/SavingsChallenge";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, PlusCircle, ArrowDownCircle } from "lucide-react";
import { useTheme } from "next-themes";

export default function SavingsHome() {
  const [showAmount, setShowAmount] = useState<Record<number, boolean>>({});

  const router = useRouter()
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [showBalance, setShowBalance] = useState(true);
  const toggleShow = (id: number) => {
    setShowAmount((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col gap-6 px-4 pb-20">

      <BalanceCard title="Savings Account" amount={1000000} loading={false} backgroundImage="/images/wave.png" />

      <SavingsChallenges challenges={challenges} />

      <div className="mt-10">
        <p className="font-poppins font-semibold text-[#858CA0] mb-3">Saving Types</p>

        <div
          onClick={() => router.push("/dashboard/savings/quick-save")}
          className={`
        mb-4
        p-5
        rounded-2xl
        border
        cursor-pointer
        ${isDark ? 'bg-card' : 'bg-[#E4F3F7]'}
         ${isDark ? 'border-border' : 'border-[#67C999]'}
        hover:shadow-md
        transition
      `}
        >
          <div className="flex flex-col items-center gap-3">

            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-foreground ">
                Quick-save
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBalance(!showBalance);
                }}
              >
                {showBalance ? (
                  <Eye size={18} className="text-foreground" />
                ) : (
                  <EyeOff size={18} className="text-foreground" />
                )}
              </button>
            </div>


            <div className="flex flex-col items-center">
              <span className="text-[10px] text-card-foreground ">
                Amount saved
              </span>

              <span className="font-semibold text-card-foreground ">
                {showBalance ? "₦30,000" : "****"}
              </span>
            </div>


            <div
              className="flex gap-4 mt-2"
              onClick={(e) => e.stopPropagation()}
            >
              <InfoBlock
                text="Add"
                icon={<PlusCircle size={18} />}
                onClick={() =>
                  router.push("/dashboard/savings/quick-save")
                }
              />

              <InfoBlock
                text="Withdraw"
                icon={<ArrowDownCircle size={18} />}
                onClick={() =>
                  router.push("/dashboard/savings/withdraw")
                }
              />
            </div>
          </div>
        </div>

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


function InfoBlock({
  text,
  icon,
  onClick,
}: {
  text: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onClick}
      className={`w-32 font-poppins text-[12px] text-card-foreground flex justify-start ${isDark ? 'bg-background' : 'bg-[#D2DDE3]'} flex gap-2 items-center justify-center rounded-lg px-4 py-2`}>
      {text}
      {icon}
    </button>
  );
}