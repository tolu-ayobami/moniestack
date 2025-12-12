"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type ChallengeCardProps = {
  title: string;
  totalSavings: number;
  mySavings: number;
  percentage?: string;
  bgColor?: string;
  onClick?: () => void;
};

export default function ChallengeCard({
  title,
  totalSavings,
  mySavings,
  percentage = "",
  bgColor = "",
  onClick,
}: ChallengeCardProps) {

  const [showBalance, setShowBalance] = useState(false);

  const toggleBalance = () => setShowBalance((prev) => !prev);

  return (
    <div
      onClick={onClick}
      className="h-auto border border-[#858CA0] mt-4 rounded-xl p-4 cursor-pointer flex-shrink-0 w-full"
      style={{ backgroundColor: bgColor }}
    >
        <div className="flex justify-between flex-wrap ">

      <div className="flex gap-2 items-center mb-4">
        
        <p className="font-poppins font-semibold text-sm text-[#2A2D7C]">{title}</p>
        <span className="cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleBalance(); }}>
          {showBalance ? <FaEye /> : <FaEyeSlash />}
        </span>
      </div>

      {percentage && (
        <div className="rounded-lg p-1 flex flex-wrap justify-center items-center w-fit bg-[#CFEBE7] mb-4">
          <p className="text-[#14AE5C] text-[8px] font-poppins">{percentage} Per Annum</p>
        </div>
      )}
      </div>

      <div className="flex justify-between">
        <div>
          <div className="flex items-center mt-2 gap-2">
            <h1 className="text-xl text-[#2A2D7C]">₦</h1>
            {showBalance ? (
              <h1 className="text-xl text-[#2A2D7C]">{totalSavings.toLocaleString()}</h1>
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
          <p className="font-poppins text-center text-[#2A2D7C] text-[8px]">Total Savings</p>
        </div>

        <div>
          <div className="flex items-center mt-2 gap-2">
            <h1 className="text-xl text-[#2A2D7C]">₦</h1>
            {showBalance ? (
              <h1 className="text-xl text-[#2A2D7C]">{mySavings.toLocaleString()}</h1>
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
          <p className="font-poppins text-center text-[#2A2D7C] text-[8px]">My Savings</p>
        </div>
      </div>
    </div>
  );
}
