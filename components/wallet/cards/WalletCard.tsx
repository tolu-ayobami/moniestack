"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { TransferModal } from "../modals/TransferModal";
import { AnimatePresence, motion } from "framer-motion";

export default function Card() {

    const [showBalance, setShowBalance] = useState(false);
    const [loading, setLoading] = useState(false);
    const [amount, setAmount] = useState<number | null>(100000);
    const router = useRouter();

    const [showTransfer, setShowTransferModal] = useState(false);

    const accountNumber = "0090123499";

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const [copied, setCopied] = useState(false);

    return (
        <div className="relative bg-card-gradient mt-6 py-3 px-4 md:p-8 w-full max-w-lg mx-auto rounded-lg text-white shadow-lg overflow-hidden">

            <Image
                src="/images/wave.png"
                alt="wave overlay"
                fill
                className="absolute bottom-0 left-0 w-full mt-3 h-auto object-contain opacity-30 pointer-events-none"
            />

            <div className="flex justify-end">
                <div className="flex items-center gap-2">
                    <h2 className="text-xs font-poppins">9087654323</h2>
                    <Image src="/icons/copy.svg" alt="copy" width={18} height={18} onClick={() => handleCopy(accountNumber)} />
                </div>

                <AnimatePresence>
                    {copied && (
                        <motion.span
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 25 }}
                            exit={{ opacity: 0 }}
                            className="absolute right-0 text-[10px] bg-white text-[#2A2D7C] px-2 py-1 rounded-md font-bold shadow-lg"
                        >
                            Copied!
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex flex-col items-center gap-1 ">
                {loading ? (
                    <p className="text-[#D1D1D6]">Loading...</p>
                ) : (
                    <div className="flex items-center gap-2">
                        {showBalance && amount !== null ? (
                            <h1 className="text-xl">₦{amount.toLocaleString()}</h1>
                        ) : (
                            <div className="flex items-center  gap-2">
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

                <p className=" text-[#D1D1D6] text-[10px] mb-2">Total Saving Balance</p>
            </div>

            <div className="flex justify-center gap-4 w-full">
                <button type="button" onClick={() => setShowTransferModal(true)} className="min-w-[120px] bg-white text-blue-900 px-6 py-2 rounded-md font-bold text-xs shadow-md">
                    Transfer
                </button>

                <button
                    type="button"
                    onClick={() => router.push("/dashboard/wallet/fund-wallet")}
                    className="min-w-[120px] bg-transparent border border-white text-white px-6 py-1 rounded-md font-bold text-xs shadow-md"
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