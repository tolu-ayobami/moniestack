"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RepayModal } from "../modals/repaymentmodal";

export default function Card() {

    

    const [hasLoan, setHasLoan] = useState(true);

    const [showRepaymentModal, setShowRepaymentModal] = useState(false);

    return (
        <div className=" relative bg-card-gradient mt-6 text-white rounded-2xl p-4 md:p-8 w-full max-w-lg mx-auto shadow-lg ">

            <Image
                src="/images/wave.png"
                alt="wave overlay"
                fill
                className="absolute bottom-0 left-0 w-full mt-3 h-auto object-contain opacity-30 pointer-events-none"
            />

            <div className="flex items-center justify-between">
                <p data-testid="loan-balance" className="text-[10px] text-[#D1D1D6] font-poppins">
                    Loan Balance
                </p>

                <div className="flex items-center gap-2">
                    <h2 className="text-sm font-poppins">9087654323</h2>
                    <Image src="/icons/copy.svg" alt="copy" width={18} height={18} />
                </div>
            </div>

            <div className="flex items-center gap-1">
                <span className="text-[12px]">₦</span>
                <p className="text-3xl font-semibold ">0.00</p>
            </div>

            <div className="flex items-center gap-4 mt-3">
                <div data-testid="repayment">
                    <p className="font-poppins text-[10px] text-[#D1D1D6]">NEXT REPAYMENT AMOUNT</p>
                    <p className="text-lg font-semibold">₦0.00</p>
                </div>

                <div data-testid="charges">
                    <p className="font-poppins text-[10px] text-[#D1D1D6]">CHARGES</p>
                    <p className="text-lg font-semibold">₦0.00</p>
                </div>
            </div>

            {!hasLoan ? (
                <Link href="/dashboard/loans" data-testid="loan-btn">
                    <button className="mt-4 p-3 w-full bg-white text-[#2A2D7C] rounded-xl">
                        Apply for Loan
                    </button>
                </Link>
            ) : (
                <button
                    onClick={() => setShowRepaymentModal(true)}
                    className="mt-4 p-3 w-full bg-white text-[#2A2D7C] rounded-xl"
                >
                    Repay Loan
                </button>
            )}
            


            <RepayModal
                isOpen={showRepaymentModal}
                onClose={() => setShowRepaymentModal(false)}
            />

        </div>
    );
}
