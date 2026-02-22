"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SuccessModal } from "@/components/modals/successmodal";
import VerifyPinDrawer from "../../../input-pin/page";
import PaymentMethodModal from "@/components/modals/FundModal";
import { PaymentMethodType } from "@/interface/type";


const schema = z.object({
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, "Minimum eligible amount is ₦5,000")
        .max(1000000, "Maximum amount is ₦1,000,000"),
});

type FormData = z.infer<typeof schema>;


export default function AddSavingsForm() {
    const router = useRouter();
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [dailyEarning, setDailyEarning] = useState<number>(0);
    const [isOpen, setIsOpen] = useState(false)
    const [showPayment, setShowPayment] = useState(false);
    const [showPin, setShowPin] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    const amount = watch("amount");

    const handlePaymentSelect = (result: any) => {
        setShowPayment(false);

        if (result.type === PaymentMethodType.WALLET) {
            walletFlow();
        }

        if (result.type === PaymentMethodType.SAVED_CARD) {
            payWithSavedCard(result.cardId);
        }

        if (result.type === PaymentMethodType.NEW_CARD) {
            payWithNewCard();
        }

        if (result.type === PaymentMethodType.BANK_TRANSFER) {
            openBankTransfer();
        }
    };

    const walletFlow = () => {
        setShowPin(true);
    };

    /* === PIN VERIFIED (same as onPinVerified) === */
    const onPinVerified = async (pin: string) => {
        setShowPin(false);

        // TODO: CALL SAVINGS API HERE
        //await new Promise((r) => setTimeout(r, 800));

        setShowSuccess(true);
    };


    function payWithSavedCard(cardId: string) {
        alert(`Paid with card ${cardId}`);
    }

    function payWithNewCard() {
        alert("Opening Paystack...");
    }

    function openBankTransfer() {
        alert("Open bank transfer sheet");
    }



    const onSubmit = async (data: FormData) => {
        await fetch("/api/savings/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                //savingsType,
                //savingsId,
                ...data,
            }),
        });

        setShowPayment(true);
    };

    return (
        <div className="">
            <HeaderWithBack
                title="Quick-save"
                subtitle="Input saving amount"
            />
            <div className="px-4 pb-6 pt-4">

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">
                    <div>
                        <label className="text-sm text-foreground">Amount to save</label>
                        <input
                            type="text"
                            {...register("amount", {
                                setValueAs: (v) =>
                                    v === "" || isNaN(Number(v)) ? undefined : Number(v),
                            })}
                            className="w-full rounded-lg bg-card border border-border px-3 py-3 text-sm"
                        />
                        {errors.amount && (
                            <span className="text-red-500 text-sm">{errors.amount.message}</span>
                        )}
                    </div>

                    <div className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-2 px-3">
                        <div className="flex gap-3">
                            <Image src="/icons/info 1.svg" alt="ticket" width={15} height={15} />
                            <p className="text-sm text-[#2A2D7C]">
                                You will earn <span className="font-poppins font-semibold"> ₦{dailyEarning.toLocaleString()}</span> daily
                            </p>
                        </div>
                    </div>

                         <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
                        <PrimaryButton type="submit" loading={isSubmitting}>
                            Continue
                        </PrimaryButton>
                    </div>
                </form>

                {showPayment && (
                    <PaymentMethodModal
                        amount={amount}
                        onClose={() => setShowPayment(false)}
                        onSelect={handlePaymentSelect}
                    />
                )}

                <VerifyPinDrawer
                    isOpen={showPin}
                    title="Confirm Funding"
                    subtitle="Enter your PIN "
                    onPinVerified={onPinVerified}
                    onClose={() => setShowPin(false)}
                />

                <SuccessModal
                    isOpen={showSuccess}
                    title="Savings Successful"
                    message="Your money has been saved successfully"
                    actionLabel="back"
                    onClose={() => setShowSuccess(false)}
                    actionurl="/dashboard/savings"
                />
            </div>
        </div>
    );
}
