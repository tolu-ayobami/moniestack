"use client";

import React, { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import dayjs from "dayjs";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SelectModal } from "@/components/modals/Durationmodal";
import { SuccessModal } from "@/components/modals/successmodal";
import SavingsSummary from "./SavingsSummary";
import VerifyPinDrawer from "@/app/dashboard/(pages)/input-pin/page";
import { PaymentMethodType } from "@/interface/type";
import PaymentMethodModal from "../modals/FundModal";
import TextInput from "@/features/(auth)/components/TextInput";
import DateInput from "../Datepicker";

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
        endDate: z.string().optional(),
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
            endDate: "",
        },
    });

    const amount = useWatch({ control, name: "amount" });
    const duration = useWatch({ control, name: "duration" });
    const startDate = useWatch({ control, name: "startDate" as any });

    const selectedOption = durationOptions.find((opt) => opt.value === duration);

    // Auto-calculate end date when start date or duration changes
    useEffect(() => {
        if (savingsType === "monie-lock" && startDate && selectedOption) {
            // Parse the start date and add months
            const start = dayjs(startDate, "YYYY-MM-DD");
            const end = start.add(selectedOption.months, "month");
            setValue("endDate" as any, end.format("YYYY-MM-DD"));
        }
    }, [startDate, selectedOption, savingsType, setValue]);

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

    const onPinVerified = async (pin: string) => {
        setShowPin(false);
        // TODO: CALL SAVINGS API HERE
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
            endDate: savingsType === "monie-lock" && "endDate" in data ? data.endDate : undefined,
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

    const pageTitle = savingsType === "monie-lock" ? "Monie Lock" : "Monie Target";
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
        <div className="h-vh pb-6 pt-4">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <TextInput
                    label="Name your savings"
                    placeholder={`Enter ${pageTitle} name`}
                    error={errors.name}
                    register={register("name")}
                />

                <div>
                    <label className="text-sm font-poppins text-foreground">
                        {savingsType === "monie-lock" ? "Amount to lock" : "Amount to save"}
                    </label>
                    <input
                        type="number"
                        {...register("amount", {
                            valueAsNumber: true,
                        })}
                        placeholder="0.00"
                        className="w-full bg-card rounded-lg border border-border px-3 py-3 text-sm"
                    />
                    {errors.amount && (
                        <span className="text-red-500 text-sm">{errors.amount.message}</span>
                    )}
                </div>

                {principal > 0 && selectedOption && (
                    <div className="flex bg-[#E9EFF6] dark:bg-blue-950/30 p-3 rounded-lg items-center">
                        <Image src="/icons/info 1.svg" alt="info" width={20} height={20} />
                        <p className="text-sm text-[#2A2D7C] dark:text-blue-300 ml-2 font-poppins">
                            You will earn <strong>₦{dailyInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> daily
                        </p>
                    </div>
                )}

                <div className="">
                    <label className="text-sm font-poppins text-foreground">How long</label>
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="w-full rounded-lg border bg-card border-border px-3 py-3 flex justify-between items-center text-sm font-poppins text-foreground"
                    >
                        <span>{displayedLabel}</span>
                        <ChevronDownIcon className="w-5 h-5 text-foreground" />
                    </button>
                    {errors.duration && (
                        <span className="text-red-500 text-sm">{errors.duration.message}</span>
                    )}
                </div>

                {isMonieLock && (
                    <div className="flex flex-col gap-4">
                        {/* Start Date */}
                        <DateInput
                            name="startDate"
                            label="Start Date"
                            control={control}
                            error={(errors as any)?.startDate}
                            minDate={dayjs()}
                            placeholder="Select start date"
                        />

                        {/* End Date - Auto-calculated, read-only */}
                        {startDate && selectedOption && (
                            <DateInput
                                name="endDate"
                                label="End Date (Auto-calculated)"
                                control={control}
                                disabled
                                placeholder="End date"
                            />
                        )}
                    </div>
                )}

                {principal > 0 && selectedOption && (
                    <div className="bg-[#E9EFF6] mb-20 dark:bg-blue-950/30 mb-4 border border-[#2A2D7C] dark:border-blue-800 p-4 rounded-lg text-sm text-[#2A2D7C] dark:text-blue-300">
                        <p className="mb-3 font-poppins">
                            You will accrue <strong>₦{totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> interest
                        </p>
                        <div className="flex justify-between mb-2 font-poppins">
                            <span>Interest Value</span>
                            <span className="font-semibold">₦{totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between font-poppins">
                            <span>Total Interest value from saving ₦{principal.toLocaleString()}</span>
                            <span className="font-semibold">₦{totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <p className="text-xs mt-2 font-poppins">
                            This is your total interest value from saving ₦{principal.toLocaleString()} for {days} Days
                        </p>
                    </div>
                )}
                <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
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