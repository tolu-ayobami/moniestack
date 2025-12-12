"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SelectModal } from "../loans/modals/Durationmodal";
import { SuccessModal } from "../modals/successmodal";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/20/solid";


const savingsSchema = z.object({
    name: z.string().min(1, "Enter a name for your savings"),
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, "Minimum amount is ₦5,000")
        .max(1000000, "Maximum amount is ₦1,000,000"),
    startDate: z.string().min(1, "Select a start date"),
    duration: z.string().min(1, "Select a duration"),
});

type SavingsFormData = z.infer<typeof savingsSchema>;

type SavingsFormProps = {
    title: string;
    apiEndpoint: string;
    successMessage?: string;
    onSuccess?: () => void;
};

const durationOptions = [
    { label: "1 Month", value: "1m", percent: "2%" },
    { label: "3 Months", value: "3m", percent: "5%" },
    { label: "6 Months", value: "6m", percent: "7%" },
    { label: "12 Months", value: "12m", percent: "10%" },
];

export default function SavingsForm({
    title,
    apiEndpoint,
    successMessage,
    onSuccess,
}: SavingsFormProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState<string | undefined>();
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const { register, handleSubmit, setValue, reset, watch, formState: { errors, isSubmitting } } = useForm<SavingsFormData>({
        resolver: zodResolver(savingsSchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            startDate: "",
            duration: "",
        }
    });

    const handleSelectDuration = (value: string) => {
        setSelectedDuration(value);
        setValue("duration", value, { shouldValidate: true });
    };

    const onSubmit = async (data: SavingsFormData) => {
        {/*try {
            const res = await fetch(apiEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to create savings");

            setIsSuccessOpen(true);
        } catch (err: any) {
            console.error(err);
            alert(err.message);
        }*/}
        console.log(data)
        setIsSuccessOpen(true);
        reset();

    };
    const selectedDurationData = durationOptions.find(
        (d) => d.value === selectedDuration
    );

    const interestRate = selectedDurationData
        ? parseFloat(selectedDurationData.percent) / 100
        : 0;

    const amount = Number(watch("amount") || 0);

    const interestValue = amount * interestRate;

    const durationLabel = selectedDurationData?.label;

    return (
        <div className=" pb-6 pt-4">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">

                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-poppins text-gray-700">Name your savings</label>
                    <input
                        type="text"
                        {...register("name")}
                        placeholder={`Enter ${title} name`}
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                </div>


                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-poppins text-gray-700">Amount to lock</label>
                    <input
                        type="number"
                        {...register("amount", { setValueAs: (v) => (v === "" ? undefined : Number(v)) })}
                        placeholder="00.00"
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.amount && <span className="text-red-500 text-sm">{errors.amount.message}</span>}
                </div>

                <div className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-1 mb-1 px-3">
                    <div className="flex gap-3">
                        <Image src="/icons/info 1.svg" alt="ticket" width={15} height={15} />
                        <p className="text-sm text-[#2A2D7C]">
                            You will earn <span className="font-poppins font-semibold">₦ 0.00</span> daily
                        </p>
                    </div>
                </div>


                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-poppins text-gray-700">Start Date</label>
                    <input
                        type="date"
                        {...register("startDate")}
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.startDate && <span className="text-red-500 text-sm">{errors.startDate.message}</span>}
                </div>


                <div className="flex flex-col space-y-1 mb-6">
                    <label className="text-sm text-gray-700 font-poppins">How long</label>
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-left text-sm flex justify-between items-center"
                    >
                        <span>
                            {selectedDuration
                                ? durationOptions.find((d) => d.value === selectedDuration)?.label
                                : "Select duration"}
                        </span>
                        <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                    </button>
                    {errors.duration && <span className="text-red-500 text-sm">{errors.duration.message}</span>}
                </div>

                {selectedDuration && (
                    <div className="pb-6 p-3 border border-[#2A2D7C] bg-[#EAF6FC] rounded-lg ">

                        <p className="text-sm text-gray-700">
                            <strong>Percent:</strong> {selectedDurationData?.percent}
                        </p>

                        <p className="text-sm text-gray-700 mt-1">
                            <strong>Interest Value:</strong> ₦{interestValue.toLocaleString()}
                        </p>

                        <p className="text-sm text-gray-600 mt-2">
                            This is your total interest value from saving{" "}
                            <strong>₦{amount.toLocaleString()}</strong> for{" "}
                            <strong>{durationLabel}</strong>.
                        </p>
                    </div>
                )}



                <PrimaryButton type="submit" loading={isSubmitting}>
                    Continue
                </PrimaryButton>
            </form>


            <SelectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                options={durationOptions}
                onSelect={handleSelectDuration}
                selected={selectedDuration}
            />


            <SuccessModal
                isOpen={isSuccessOpen}
                onClose={() => setIsSuccessOpen(false)}
                title="Savings Created"
                message={`${title} has been successfully created.`}
                actionLabel="Back"
                actionHref={`/dashboard/savings/${title.toLowerCase().replace(/\s/g, "-")}`}
                iconSrc="/icons/success.svg"
            />
        </div>
    );
}
