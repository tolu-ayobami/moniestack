"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { RepayModal } from "../modals/repaymentmodal";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Card() {
    const router = useRouter();

    const [hasLoan, setHasLoan] = useState(false);
    const [showRepaymentModal, setShowRepaymentModal] = useState(false);
    const [showLoanBalance, setShowLoanBalance] = useState(false);
    const [copied, setCopied] = useState(false);

    const accountNumber = "0090123499";

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (

        <div className="relative bg-card-gradient mt-6 py-3 px-4 md:p-8 w-full max-w-lg mx-auto rounded-lg text-white shadow-lg overflow-hidden">

            <Image
                src="/images/wave.png"
                alt="wave overlay"
                fill
                className="absolute bottom-0 left-0 w-full h-auto object-contain opacity-30 pointer-events-none"
            />

            <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start">
                    {/* Left: Balance */}
                    <div>
                        <div className="flex items-center gap-2">
                            <p className="text-[10px] text-[#D1D1D6] font-poppins uppercase tracking-wider">
                                Loan Balance
                            </p>
                            <button
                                onClick={() => setShowLoanBalance(!showLoanBalance)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                {showLoanBalance ? <FaEye size={14} /> : <FaEyeSlash size={14} />}
                            </button>
                        </div>

                        {showLoanBalance ? (
                            <h2 className="text-xl font-bold">₦ 0.00</h2>
                        ) : (
                            <div className="flex gap-1 mt-3">
                                <div className="w-4 h-1 bg-white rounded-sm" />
                                <div className="w-4 h-1 bg-white rounded-sm" />
                                <div className="w-1 h-1 bg-white mb-2" />
                                <div className="w-4 h-1 bg-white rounded-sm" />
                            </div>
                        )}
                    </div>

                    {/*<div className="">
                        <p className="text-[10px] text-[#D1D1D6] uppercase font-poppins tracking-wider">
                            Charges
                        </p>
                        <h2 className="text-sm font-semibold">₦0.00</h2>
                    </div>*/}

                    {/* Right: Next Repayment */}
                    <div className="text-right">
                        <p className="text-[10px] text-[#D1D1D6] uppercase font-poppins tracking-wider">
                            Next Repayment
                        </p>
                        <h2 className="text-lg font-semibold">₦0.00</h2>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                    {/* CTA Button */}
                    {!hasLoan ? (
                        <button
                            onClick={() => router.push("/dashboard/loans/loan-types")}
                            className="bg-white text-blue-900 px-6 py-2 rounded-md font-bold text-xs shadow-md"
                        >
                            Apply for loan
                        </button>
                    ) : (
                        <button
                            onClick={() => setShowRepaymentModal(true)}
                            className="bg-white text-[#2A2D7C] px-6 py-2.5 rounded-xl font-bold text-xs shadow-md active:scale-95 transition-transform"
                        >
                            Repay Loan
                        </button>
                    )}

                    {/* Account Number + Copy */}
                    <div className="flex items-center gap-2 text-sm font-poppins text-[#D1D1D6] relative">
                        <span className="font-medium tracking-tight">{accountNumber}</span>
                        <button
                            onClick={() => handleCopy(accountNumber)}
                            className="hover:scale-110 transition-transform"
                        >
                            <Image src="/icons/copy.svg" alt="copy" width={18} height={18} />
                        </button>

                        <AnimatePresence>
                            {copied && (
                                <motion.span
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: -25 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute right-0 text-[10px] bg-white text-[#2A2D7C] px-2 py-1 rounded-md font-bold shadow-lg"
                                >
                                    Copied!
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <RepayModal
                isOpen={showRepaymentModal}
                onClose={() => setShowRepaymentModal(false)}
            />
        </div>
    );
}