"use client";

import React, { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SelectModal } from "@/components/modals/Durationmodal";
import { SuccessModal } from "@/components/modals/successmodal";
import SavingsSummary from "./SavingsSummary";
import VerifyPinDrawer from "@/app/dashboard/(pages)/input-pin/page";
import { PaymentMethodType } from "@/interface/type";
import PaymentMethodModal from "../modals/FundModal";

type SavingsType = "monie-lock" | "monie-target";

type SavingsFormProps = {
    savingsType: SavingsType;
    apiEndpoint: string;
};

const savingsSchema = z.discriminatedUnion("savingsType", [
    z.object({
        savingsType: z.literal("monie-lock"),
        name: z.string().min(1, "Enter a name for your savings"),
        amount: z.union([z.number().min(5000, "Minimum amount is ₦5,000"), z.nan()])
            .refine((val) => !isNaN(val) && val >= 5000, "Minimum amount is ₦5,000"),
        startDate: z.string().min(1, "Select a start date"),
        duration: z.string().min(1, "Select a duration"),
    }),
    z.object({
        savingsType: z.literal("monie-target"),
        name: z.string().min(1, "Enter a name for your savings"),
        amount: z.union([z.number().min(5000, "Minimum amount is ₦5,000"), z.nan()])
            .refine((val) => !isNaN(val) && val >= 5000, "Minimum amount is ₦5,000"),
        duration: z.string().min(1, "Select a duration"),
    }),
]);

type SavingsFormData = z.infer<typeof savingsSchema>;

const durationOptions = [
    { label: "1 Month", value: "1m", months: 1, rate: 23 },
    { label: "3 Months", value: "3m", months: 3, rate: 23 },
    { label: "6 Months", value: "6m", months: 6, rate: 23 },
    { label: "12 Months", value: "12m", months: 12, rate: 23 },
];

export default function SavingsForm({
    savingsType,
    apiEndpoint,
}: SavingsFormProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState<string>();
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [showSummary, setShowSummary] = useState(false);
    const [summaryData, setSummaryData] = useState<any>(null);


    const [showPayment, setShowPayment] = useState(false);
    const [showPin, setShowPin] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        control,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<SavingsFormData>({
        resolver: zodResolver(savingsSchema),
        mode: "onChange",
        defaultValues: {
            savingsType,
            duration: "",
            name: "",
            startDate: "",
        },
    });

    const amount = useWatch({ control, name: "amount" });
    const duration = useWatch({ control, name: "duration" });

    const selectedOption = durationOptions.find((opt) => opt.value === duration);

    const principal = !isNaN(amount) && amount > 0 ? amount : 0;
    const monthlyRate = selectedOption ? selectedOption.rate / 100 / 12 : 0;
    const numMonths = selectedOption ? selectedOption.months : 0;

    const dailyInterest = principal * monthlyRate / 30;
    const totalInterest = principal * (selectedOption ? selectedOption.rate / 100 : 0) * (numMonths / 12);
    const totalValue = principal + totalInterest;
    const days = numMonths * 30;

    const handleSelectDuration = (value: string) => {
        setSelectedDuration(value);
        setValue("duration", value, { shouldValidate: true });
        setIsModalOpen(false);
    };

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


    const onSubmit = async (data: SavingsFormData) => {
        console.log("Payload:", data);

        const summaryPayload = {
            name: data.name,
            amount: data.amount,
            startDate: savingsType === "monie-lock" && "startDate" in data ? data.startDate : undefined,
            duration: data.duration,
            interestRate: selectedOption?.rate || 0,
            withholdingTax: totalInterest * 0.1,
            totalValue: totalValue,
        };

        setSummaryData(summaryPayload);
        setShowSummary(true);
    };

    const handleConfirm = async () => {
        setShowPayment(true);
        setShowSummary(false);
    };

    const pageTitle =
        savingsType === "monie-lock" ? "Monie Lock" : "Monie Target";
    const isMonieLock = savingsType === "monie-lock";

    const displayedLabel = selectedDuration
        ? durationOptions.find((d) => d.value === selectedDuration)?.label || "Select duration"
        : "Select duration";

    if (showSummary && summaryData) {
        return (
            <SavingsSummary
                savingsType={savingsType}
                data={summaryData}
                onConfirm={handleConfirm}
                isSubmitting={isSubmitting}
            />
        );
    }

    return (
        <div className="pb-6 pt-4">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div>
                    <label className="text-sm font-poppins text-gray-700">
                        Name your savings
                    </label>
                    <input
                        type="text"
                        {...register("name")}
                        placeholder={`Enter ${pageTitle} name`}
                        className="w-full rounded-lg border px-3 py-3 text-sm"
                    />
                    {errors.name && (
                        <span className="text-red-500 text-sm">
                            {errors.name.message}
                        </span>
                    )}
                </div>

                <div>
                    <label className="text-sm font-poppins text-gray-700">
                        {savingsType === "monie-lock"
                            ? "Amount to lock"
                            : "Amount to save"}
                    </label>
                    <input
                        type="number"
                        {...register("amount", {
                            valueAsNumber: true,
                        })}
                        placeholder="0.00"
                        className="w-full rounded-lg border px-3 py-3 text-sm"
                    />
                    {errors.amount && (
                        <span className="text-red-500 text-sm">
                            {errors.amount.message}
                        </span>
                    )}
                </div>

                {principal > 0 && selectedOption && (
                    <div className="flex bg-[#E9EFF6] p-3 rounded-lg items-center">
                        <Image src="/icons/info 1.svg" alt="info" width={20} height={20} />
                        <p className="text-sm text-[#2A2D7C] ml-2">
                            You will earn <strong>₦{dailyInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> daily
                        </p>
                    </div>
                )}

                {isMonieLock && (
                    <div>
                        <label className="text-sm font-poppins text-gray-700">
                            Start Date
                        </label>
                        <input
                            type="date"
                            {...register("startDate")}
                            className="w-full rounded-lg border px-3 py-3 text-sm"
                        />
                        {"startDate" in errors && (
                            <span className="text-red-500 text-sm">
                                {errors.startDate?.message}
                            </span>
                        )}
                    </div>
                )}

                <div className="mb-6">
                    <label className="text-sm font-poppins text-gray-700">
                        How long
                    </label>
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="w-full rounded-lg border bg-white px-3 py-3 flex justify-between items-center text-sm"
                    >
                        <span>{displayedLabel}</span>
                        <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                    </button>
                    {errors.duration && (
                        <span className="text-red-500 text-sm">
                            {errors.duration.message}
                        </span>
                    )}
                </div>

                {principal > 0 && selectedOption && (
                    <div className="bg-[#E9EFF6] mb-4 border border-[#2A2D7C] p-4 rounded-lg text-sm text-[#2A2D7C]">
                        <p className="mb-3">
                            You will accrue <strong>₦{totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> interest
                        </p>
                        <div className="flex justify-between mb-2">
                            <span>Interest Value</span>
                            <span className="font-semibold">₦{totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Total Interest value from saving ₦{principal.toLocaleString()}</span>
                            <span className="font-semibold">₦{totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <p className="text-xs mt-2">
                            This is your total interest value from saving ₦{principal.toLocaleString()} for {days} Days
                        </p>
                    </div>
                )}

                <div className="fixed ixed bottom-10 left-0 right-0 p-4">
                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </div>
            </form>

            <SelectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                options={durationOptions.map((opt) => ({ label: opt.label + ` - ${opt.rate}%`, value: opt.value }))}
                onSelect={handleSelectDuration}
                selected={selectedDuration}
            />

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
    );
}