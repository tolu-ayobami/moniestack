"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { TransferModal } from "../modals/TransferModal";

export default function Card() {

    const [showBalance, setShowBalance] = useState(false);
    const [loading, setLoading] = useState(false);
    const [amount, setAmount] = useState<number | null>(100000);
    const router = useRouter();

    const [showTransfer, setShowTransferModal] = useState(false);

    return (
        <div className=" relative bg-card-gradient mt-6 text-white rounded-2xl p-4 md:p-8 w-full max-w-lg mx-auto shadow-lg ">

            <Image
                src="/images/wave.png"
                alt="wave overlay"
                fill
                className="absolute bottom-0 left-0 w-full mt-3 h-auto object-contain opacity-30 pointer-events-none"
            />

            <div className="flex justify-end">
                <div className="flex items-center gap-2">
                    <h2 className="text-sm font-poppins">9087654323</h2>
                    <Image src="/icons/copy.svg" alt="copy" width={18} height={18} />
                </div>
            </div>

            <div className="flex flex-col items-center gap-2 mt-4">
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

                <p className="font-poppins text-[#D1D1D6] text-xs">Total Saving Balance</p>
            </div>

            <div onClick={() => setShowTransferModal(true)}   className="flex gap-2 mt-6 w-full">
                <button type="button" className="w-1/2 p-3  bg-white text-[#2A2D7C] font-semibold font-poppins rounded-xl">
                    Transfer
                </button>

                <button
                    type="button"
                    onClick={() => router.push("/dashboard/wallet/fund-wallet")}
                    className="w-1/2 p-3  border boder-white text-white font-semibold font-poppins rounded-xl"
                >
                    Fund
                </button>
            </div>

            <TransferModal
                isOpen={showTransfer}
                onClose={() => setShowTransferModal(false)}
            />
        </div>
    );
}
