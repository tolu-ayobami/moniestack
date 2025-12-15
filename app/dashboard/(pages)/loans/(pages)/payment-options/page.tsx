"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import HeaderWithBack from "@/components/HeaderwithBack";
import PaymentSelectModal, { Card, PaymentOption } from "@/components/loans/modals/PaymentOptionModal";
import { SuccessModal } from "@/components/modals/successmodal";

export default function Page() {
    const router = useRouter();

    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState<PaymentOption>(null);
    const [repayment, setRepayment] = useState<{ amount: number; repaymentId: string } | null>(null);
    const [savedCards, setSavedCards] = useState<Card[]>([]);
    const [loadingCards, setLoadingCards] = useState(false);

    useEffect(() => {
        const data = localStorage.getItem("currentRepayment");
        if (data) {
            setRepayment(JSON.parse(data));
        } else {
            router.push("/dashboard");
        }
    }, [router]);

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

    const handleOptionClick = (option: PaymentOption) => {
        setSelectedOption(option);
        setIsSelectModalOpen(true);
        if (option === "savedCard") {
            fetchSavedCards();
        }
    };

    const handleConfirmPayment = (method?: Card | "wallet" | "newCard") => {
        if (!repayment) return;
        localStorage.setItem(
            "currentRepayment",
            JSON.stringify({
                ...repayment,
                paymentMethod: method,
            })
        );
        setIsSelectModalOpen(false);
        setIsSuccessOpen(true);
    };

    return (
        <div className="pt-4">
            <HeaderWithBack
                title="Payment Options"
                subtitle="Select payment option"
            />
        
        <div className="px-4 pb-6">

            {repayment && (
                <div className="mt-12 flex flex-col gap-4">

                    <div
                        className="p-4 flex items-center bg-white border border-gray-100 rounded-lg gap-2 cursor-pointer"
                        onClick={() => handleOptionClick("wallet")}
                    >
                        <Image src="/images/wallet.png" alt="logo" width={25} height={25} />
                        <p className="font-poppins text-sm">Use my Moniestack Wallet</p>
                    </div>

                    <div
                        className="p-4 flex items-center bg-white border border-gray-100 rounded-lg gap-2 cursor-pointer"
                        onClick={() => handleOptionClick("savedCard")}
                    >
                        <Image src="/images/card.png" alt="logo" width={25} height={25} />
                        <p className="font-poppins text-sm">Use saved card</p>
                    </div>

                    <Link href="/dashboard/loans/new-card">
                        <div className="p-4 flex items-center bg-white border border-gray-100 rounded-lg gap-2 cursor-pointer">
                            <Image src="/images/newcard.png" alt="logo" width={25} height={25} />
                            <p className="font-poppins text-sm">Pay with new card</p>
                        </div>
                    </Link>
                </div>
            )}

           
            <SuccessModal
                isOpen={isSuccessOpen}
                onClose={() => {
                    setIsSuccessOpen(false);
                    localStorage.removeItem("currentRepayment");
                    router.push("/dashboard");
                }}
                title="Repayment Successful"
                message="Your repayment has been successfully initialized."
                actionLabel="Get Started"
                actionHref="/dashboard/"
                iconSrc="/icons/success.svg"
            />

            
            <PaymentSelectModal
                isOpen={isSelectModalOpen}
                onClose={() => setIsSelectModalOpen(false)}
                selectedOption={selectedOption}
                repayment={repayment}
                onSelect={(method) => handleConfirmPayment(method)}
            />

        </div>
        </div>
    );
}
