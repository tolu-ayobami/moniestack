"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type SavingsCardProps = {
    userId: string;
};

export default function Card({ userId }: SavingsCardProps) {
    const [balance, setBalance] = useState<number | null>(120000);
    const [interest, setInterest] = useState<number | null>(5000);
    const [loading, setLoading] = useState(false);

    const [showBalance, setShowBalance] = useState(false);
    const toggleBalance = () => setShowBalance(prev => !prev);

    {/* useEffect(() => {

        async function fetchBalance() {
            try {
                setLoading(true);

                const res = await fetch(`/',${userId}`);
                const data = await res.json();
                setBalance(data.balance);
            } catch (error) {
                console.error("Failed to fetch balance", error);
                setBalance(null);
            } finally {
                setLoading(false);
            }
        }

        fetchBalance();
    }, [userId]);*/}



    return (
        <div className="h-auto mt-8 border border-[#858CA0] rounded-xl p-4">
            <div
                className=" rounded-xl mb-5">

                <div className='flex justify-between'>
                    <div className='flex gap-2 items-center'>
                        <p className="font-poppins font-semibold text-[#2A2D7C]">Grinder</p>

                        <span className="cursor-pointer" onClick={toggleBalance}>
                            {showBalance ? <FaEye /> : <FaEyeSlash />}
                        </span>
                    </div>

                    <div
                        className='rounded-lg p-1 flex justify-center items-center w-fit bg-[#CFEBE7]'

                    >
                        <p className='text-[#14AE5C] text-[8px] font-poppins'>15% Per Annum</p>
                    </div>
                </div>

                <div className="flex  justify-between mt-8">

                    <div className="">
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

                        <p className="font-poppins  text-center text-[#2A2D7C] text-[8px]">Savings Balance</p>
                    </div>



                    <div className="">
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

                        <p className="font-poppins text-center text-[#2A2D7C] text-[8px]">Interest acrrued</p>
                    </div>

                </div>

            </div>
        </div>
    );
}
