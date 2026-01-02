"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const PaymentSelectModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
    isOpen,
    onClose,
}) => {

    const router = useRouter()

    const [loadingCards, setLoadingCards] = useState(false);

    const [selectedOption, setSelectedOption] = useState("wallet");
    if (!isOpen) return null;

    return (
        <div onClick={onClose} className="fixed inset-0 flex items-end justify-center z-50 px-1 ">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">
                <h2 className="text-lg font-semibold text-center text-[#2A2D7C]">Payment Method</h2>

                <div className="flex flex-col gap-4 mt-6 overflow-y-auto">
                    <button
                        onClick={() => router.push("/dashboard/new-card")}
                        className="flex gap-2 items-center bg-[#E5F2FF] p-3 rounded-lg"
                    >
                        <Image src="/images/wallet.png" alt="walletlogo" width={30} height={30} />
                        <div className="flex flex-col text-left">
                            <p className="font-semibold font-poppins text-sm">Bank Transfer</p>

                        </div>
                    </button>

                    <div className="flex justify-between bg-[#E5F2FF] p-3 rounded-lg items-center">
                        <div className="flex gap-2">
                            <Image src="/images/card.png" alt="card" width={40} height={40} />
                            <div className="flex flex-col justify-between">
                                <p className="font-poppins text-sm font-semibold">No card added</p>
                                <p className="text-[#A6A6A6] text-sm">Tap add new card to add card</p>
                            </div>
                        </div>
                        <Link href="/dashboard/new-card" className="text-[#007AFF] underline mt-2 text-sm">
                            Add card
                        </Link>
                    </div>
                </div>

                <Link href="/dashboard/create-pin">
                    <button
                        className="mt-6 py-3 w-full bg-[#0D1227] text-white rounded-lg"
                    >
                        Continue
                    </button>
                </Link>
            </div>
        </div >
    );
};

export default PaymentSelectModal;
