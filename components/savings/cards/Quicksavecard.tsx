"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type SavingsCardProps = {
  title: string;
  balance: number;
  interest: number;
  percentage: string;  
  type:string;
};

export default function SavingsCard({
  title,
  balance,
  interest,
  percentage,
  type
}: SavingsCardProps) {
  const [showBalance, setShowBalance] = useState(false);

  const toggleBalance = () => setShowBalance((prev) => !prev);

  return (
    <div className="h-auto mt-5 border border-[#858CA0] rounded-xl p-4">
      <div className="rounded-xl mb-5">
        <div className="flex justify-between flex-wrap">
          <div className="flex gap-2 items-center">
            <p className="font-poppins font-semibold text-[#2A2D7C]">{title}</p>

            <span className="cursor-pointer" onClick={toggleBalance}>
              {showBalance ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          <div
            className="rounded-lg p-1 flex justify-center items-center w-fit bg-[#CFEBE7]"
          >
            <p className="text-[#14AE5C] text-[8px] font-poppins">{percentage} Per Annum</p>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <div>
            <div className="flex items-center mt-2 gap-2">
              <h1 className="text-xl text-[#2A2D7C]">₦</h1>
              {showBalance ? (
                <h1 className="text-xl text-[#2A2D7C]">{balance?.toLocaleString()}</h1>
              ) : (
                <div className="flex gap-1 mt-2">
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-1 h-1 bg-black mb-2"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                </div>
              )}
            </div>

            <p className="font-poppins text-center text-[#2A2D7C] text-[8px]">{type === "challenge"? "Total Savings" :"Savings Balance"}</p>
          </div>
          <div>
            <div className="flex items-center mt-2 gap-2">
              <h1 className="text-xl text-[#2A2D7C]">₦</h1>
              {showBalance ? (
                <h1 className="text-xl text-[#2A2D7C]">{interest?.toLocaleString()}</h1>
              ) : (
                <div className="flex gap-1 mt-2">
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-1 h-1 bg-black mb-2"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                  <div className="w-4 h-1 bg-black rounded-sm"></div>
                </div>
              )}
            </div>
            <p className="font-poppins text-center text-[#2A2D7C] text-[8px]">
              {type === "challenge" ? "My Savings": "Interest Accrued"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
