"use client";
import React from "react";
import { useRouter } from "next/navigation";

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

    const router = useRouter()
  return (
    <div>
      <p className="font-poppins font-semibold text-[#858CA0] mb-3">Savings Challenge</p>
      <div  className="pb-4 flex overflow-x-auto gap-4 scrollbar-hide">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            onClick={() => router.push(`/dashboard/savings/challenge/${challenge.id}`)}
            className="flex-shrink-0 w-64 rounded-lg p-4 shadow-md flex flex-col gap-4"
            style={{ backgroundColor: challenge.bgColor }}
          >
            <p className="font-poppins font-semibold text-[#2A2D7C]">{challenge.title}</p>
            <div className="flex justify-between">
              <div>
                <p className="font-poppins text-[10px] text-[#2A2D7C]">Members</p>
                <p className="font-semibold font-poppins">{challenge.members.toLocaleString()}</p>
              </div>
              <div>
                <p className="font-poppins text-[10px] text-[#2A2D7C]">Amount each</p>
                <p className="font-semibold font-poppins">₦{challenge.amountEach.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
