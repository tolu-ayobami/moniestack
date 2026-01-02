"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export type Card = { id: string; last4: string; brand: string };
export type PaymentOption = "wallet" | "savedCard" | "newCard" | null;

type PaymentSelectModalProps = {
    isOpen: boolean;
    onClose: () => void;
    selectedOption: PaymentOption;
    onSelect: (method: Card | "wallet" | "newCard") => void;
    repayment?: { amount: number; repaymentId: string } | null;
};

const PaymentSelectModal: React.FC<PaymentSelectModalProps> = ({
    isOpen,
    onClose,
    selectedOption,
    onSelect,
    repayment,
}) => {
    const [savedCards, setSavedCards] = useState<Card[]>([]);
    const [loadingCards, setLoadingCards] = useState(false);

    useEffect(() => {
        if (selectedOption === "savedCard") {
            fetchSavedCards();
        }
    }, [selectedOption]);


    const fetchSavedCards = async () => {
        setLoadingCards(true);
        await new Promise((r) => setTimeout(r, 500));
        const response: Card[] = [
            { id: "1", last4: "5678", brand: "Visa" },
            { id: "2", last4: "1234", brand: "Mastercard" },
        ];
        setSavedCards(response);
        setLoadingCards(false);
    };

    if (!isOpen || !repayment) return null;

    return (
        <div onClick={onClose} className="fixed inset-0 flex items-end justify-center z-50 px-1 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">
                <h2 className="text-lg font-semibold text-center text-[#2A2D7C]">Payment Method</h2>
                <div className="flex flex-col gap-4 mt-6 overflow-y-auto">

                    {selectedOption === "wallet" && (
                        <button
                            onClick={() => onSelect("wallet")}
                            className="flex gap-2 items-center bg-[#E5F2FF] p-3 rounded-lg"
                        >
                            <Image src="/images/wallet.png" alt="walletlogo" width={30} height={30} />
                            <div className="flex flex-col text-left">
                                <p className="font-semibold font-poppins">Moniestack Wallet</p>
                                <p className="text-[#A6A6A6]">Balance ₦{repayment.amount}</p>
                            </div>
                        </button>
                    )}

                    {selectedOption === "savedCard" && (
                        <>
                            {loadingCards ? (
                                <p className="text-center text-gray-500">Loading cards...</p>
                            ) : savedCards.length > 0 ? (
                                savedCards.map((card) => (
                                    <button
                                        key={card.id}
                                        onClick={() => onSelect(card)}
                                        className="flex gap-2 items-center bg-[#E5F2FF] p-3 rounded-lg"
                                    >
                                        <Image src="/images/card.png" alt="card" width={30} height={30} />
                                        <div className="flex flex-col text-left">
                                            <p className="font-semibold font-poppins">
                                                {card.brand} ****{card.last4}
                                            </p>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="flex justify-between bg-[#E5F2FF] p-3 rounded-lg items-center">
                                    <div className="flex gap-2">
                                        <Image src="/images/card.png" alt="card" width={40} height={40} />
                                        <div className="flex flex-col justify-between">
                                            <p className="font-poppins">No card added</p>
                                            <p className="text-[#A6A6A6] text-sm">Tap add new card to add card</p>
                                        </div>
                                    </div>
                                    <Link href="/dashboard/new-card" className="text-[#007AFF] underline mt-2 text-sm">
                                        Add card
                                    </Link>
                                </div>
                            )}
                        </>
                    )}

                    {selectedOption === "newCard" && (
                        <Link href="dashboard/new-card" className="flex gap-2 items-center bg-[#E5F2FF] p-3 rounded-lg">
                            <Image src="/images/newcard.png" alt="new card" width={30} height={30} />
                            <p className="font-poppins font-semibold">Add New Card</p>
                        </Link>
                    )}

                </div>

                <button
                    className="mt-6 py-3 w-full bg-gray-300 text-black rounded-lg"
                    onClick={onClose}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default PaymentSelectModal;
