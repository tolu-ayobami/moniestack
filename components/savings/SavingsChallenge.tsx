"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

type Challenge = {
  id: number;
  title: string;
  members: number;
  amountEach: number;
  bgColor: string;
};

type SavingsChallengesProps = {
  challenges: Challenge[];
};

export default function SavingsChallenges({ challenges }: SavingsChallengesProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const router = useRouter()
  return (
    <div>
      <p className="font-poppins font-semibold text-foreground  mb-3">Savings Challenge</p>
      <div className="pb-4 flex overflow-x-auto gap-4 scrollbar-hide">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            onClick={() => router.push(`/dashboard/savings/challenge/${challenge.id}`)}
            className={`flex-shrink-0 w-64 rounded-lg p-4 shadow-md flex flex-col gap-4  ${isDark ? 'bg-card' : 'bg-[#E4F3F7]'} ${isDark ? 'border-border' : 'border-[#67C999]'}`}
          >
            <p className="font-poppins font-semibold text-foreground ">{challenge.title}</p>
            <div className="flex justify-between">
              <div>
                <p className="font-poppins text-[10px] text-foreground ">Members</p>
                <p className="font-semibold font-poppins">{challenge.members.toLocaleString()}</p>
              </div>
              <div>
                <p className="font-poppins text-[10px] text-foreground ">Amount each</p>
                <p className="font-semibold font-poppins">₦{challenge.amountEach.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
