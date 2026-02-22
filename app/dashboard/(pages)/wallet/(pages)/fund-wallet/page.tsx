"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { useState } from "react";
import PaymentMethodModal from "@/components/modals/FundModal";
import { PaymentMethodType } from "@/interface/type";
import { SuccessModal } from "@/components/modals/successmodal";
import VerifyPinDrawer from "../../../input-pin/page";

const schema = z.object({
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, "Minimum eligible amount is ₦5,000")
        .max(1000000, "Maximum amount is ₦1,000,000"),
});

type FormData = z.infer<typeof schema>;

export default function AddSavingsForm() {
    const router = useRouter();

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

    const amount = watch("amount")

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
        await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({

                ...data,
            }),
        });

        setShowPayment(true);
    };

    return (
        <div className="">

            <HeaderWithBack
                title="Fund Wallet"
                subtitle="Input Fund amount"
            />
            <div className="px-4 pb-6 pt-4">

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">

                    <div>
                        <label className="text-sm text-foreground">Amount to fund</label>
                        <input
                            type="text"
                            placeholder="00.00"
                            {...register("amount", {
                                setValueAs: (v) =>
                                    v === "" || isNaN(Number(v)) ? undefined : Number(v),
                            })}
                            className="w-full rounded-lg border border-border bg-card px-3 py-3 text-sm"
                        />
                        {errors.amount && (
                            <span className="text-red-500 text-sm">{errors.amount.message}</span>
                        )}
                    </div>

                    <div className="fixed  flex gap-3 bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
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
                    actionurl="/dashboard/wallet"
                />
            </div>
        </div>
    );
}
