"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'react-toastify'
import { useRouter } from "next/navigation";
import { RepaymentSchema, repaymentSchema } from "../Schemas";
import { SuccessModal } from "@/components/modals/successmodal";
import VerifyPinDrawer from "@/app/dashboard/(pages)/input-pin/page";
import PaymentMethodModal from "@/components/modals/FundModal";
import { PaymentMethodType } from "@/interface/type";
import { useTheme } from "next-themes";
import Portal from "@/components/portal";


export const RepayModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
    isOpen,
    onClose,
}) => {
    const router = useRouter();
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const {
        register,
        handleSubmit,
        watch,
        clearErrors,
        formState: { errors },
    } = useForm<RepaymentSchema>({
        resolver: zodResolver(repaymentSchema),
    });

    const selected = watch("option");

    const [amount, setAmount] = useState<number>(0);

    const [showPayment, setShowPayment] = useState(false);
    const [showPin, setShowPin] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (selected !== "other") {
            clearErrors("otherAmount");
        }
    }, [selected, clearErrors]);

    {/* async function repayLoan(amount: number) {
        const response = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount }),
        });

        if (!response.ok) {
            throw new Error("Failed to create repayment");
        }

        return response.json();
    }


    const mutation = useMutation({
        mutationFn: repayLoan,
        onSuccess: (data) => {
            toast.success("Repayment initialized!");
            localStorage.setItem("currentRepayment", JSON.stringify(data));
            onClose();
            router.push("dashboard/loans/payment-options")
        },
        onError: (error: any) => {
            toast.error(error.message || "Something went wrong");
        },
    });*/}

    const handlePaymentSelect = (result: any) => {
        setShowPayment(false);
        //onClose();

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
        onClose();
        toast.success(`Paid with card ${cardId}`);
    }

    function payWithNewCard() {
        onClose();
        toast.success("Opening Paystack...");
    }

    function openBankTransfer() {
        onClose();
        toast.success("Open bank transfer sheet");
    }


    const onSubmit = (data: RepaymentSchema) => {
        const amount =
            data.option === "other" ? Number(data.otherAmount) : Number(data.option);

        //const repaymentId = "12345";

        //localStorage.setItem("currentRepayment", JSON.stringify({ amount, repaymentId }));
        setAmount(amount);

        setShowPayment(true);
        console.log(amount)

        //router.push("/dashboard/loans/payment-options")

        //mutation.mutate(amount);
    };

    if (!isOpen) return null;

    return (
        <Portal>

            <div onClick={onClose} className="fixed inset-0 z-50 flex items-end justify-center z-50 backdrop-blur-sm px-1">
                <div onClick={(e) => e.stopPropagation()} className="bg-background w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">


                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-1 bg-gray-300 rounded-full" />
                    </div>

                    <h2 className="text-lg font-semibold text-center text-primary-text">
                        Repayment
                    </h2>
                    <p className="text-center text-[#0D1227] font-poppins">
                        Select payment to make
                    </p>


                    <form onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto mt-6">


                        <div className="flex flex-col gap-4">
                            <label className={`flex items-center gap-3  ${isDark ? "bg-card" : "bg-gray-100"} p-3 rounded-lg`}>
                                <input type="radio" value="45000" {...register("option")} className="accent-[#0D1227]" />
                                <span className="text-foreground font-poppins">₦45,000</span>
                            </label>

                            <label className={`flex items-center gap-3  ${isDark ? "bg-card" : "bg-gray-100"} p-3 rounded-lg`}>
                                <input type="radio" value="25000" {...register("option")} className="accent-[#0D1227]" />
                                <span className="text-foreground font-poppins">₦25,000</span>
                            </label>

                            <label className={`flex flex-col gap-2  ${isDark ? "bg-card" : "bg-gray-100"} p-3 rounded-lg`}>
                                <div className="flex items-center gap-3">
                                    <input type="radio" value="other" {...register("option")} className="accent-[#0D1227]" />
                                    <span className="text-foreground font-poppins">Other Amount</span>
                                </div>
                            </label>

                            {selected === "other" && (
                                <input
                                    type="number"
                                    placeholder="Enter amount"
                                    {...register("otherAmount")}
                                    className="border border-border outline-none text-foreground bg-card rounded-lg p-2 mt-1"
                                />
                            )}

                            {errors.option && (
                                <p className="text-sm text-red-500 mt-1">{errors.option.message}</p>
                            )}


                            {errors.otherAmount && (
                                <p className="text-sm text-red-500">
                                    {errors.otherAmount.message}
                                </p>
                            )}

                        </div>


                        <button
                            type="submit"
                            //disabled={mutation.isPending}
                            className="bg-[#07187A] text-white w-full py-3 rounded-lg mt-6 flex justify-center items-center disabled:opacity-50"
                        >
                            {/* {mutation.isPending ? "Processing..." : "Pay Now"}*/}
                            continue
                        </button>
                    </form>
                </div>
            </div>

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
                title="Repayment Successful"
                message="Your money has been paid successfully"
                actionLabel="back"
                onClose={() => {
                    setShowSuccess(false);
                    onClose();
                }}
                actionurl="/dashboard"
            />
        </Portal>
    );
};
