"use client";
import { useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type BalanceCardProps = {
  title?: string;
  amount: number | null;
  loading?: boolean;
  backgroundImage?: string;
  onFetch?: () => Promise<number>; 
};

export default function BalanceCard({
  title = "Account Balance",
  amount,
  loading = false,
  backgroundImage = "/images/wave.png",
}: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="h-[170px] relative bg-savingscard mt-6 text-white rounded-2xl p-4 md:p-8 w-full max-w-lg mx-auto shadow-lg flex justify-center items-center">
      
      
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt="wave overlay"
          fill
          className="absolute bottom-0 left-0 w-full h-auto object-contain opacity-30 pointer-events-none"
        />
      )}

      <div className="flex flex-col justify-center items-center z-10 gap-3">
        <p className="font-poppins text-[#D1D1D6] text-sm">{title}</p>

        <div className="flex flex-col items-center gap-2">
          {loading ? (
            <p className="text-[#D1D1D6]">Loading...</p>
          ) : (
            <div className="flex items-center gap-2">
              {showBalance && amount !== null ? (
                <h1 className="text-xl">₦{amount.toLocaleString()}</h1>
              ) : (
                <div className="flex items-center mt-2 gap-2">
                  <h1 className="text-xl">₦</h1>
                  <div className="flex gap-1 mt-2">
                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                    <div className="w-1 h-1 bg-white mb-2"></div>
                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                  </div>
                </div>
              )}

              <button type="button" onClick={() => setShowBalance(!showBalance)} className="text-white">
                {showBalance ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
          )}

          <p className="font-poppins text-[#D1D1D6] text-xs">Total Balance</p>
        </div>
      </div>
    </div>
  );
}
