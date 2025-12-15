"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SelectModal } from "@/components/loans/modals/Durationmodal";
import { SuccessModal } from "@/components/modals/successmodal";



type SavingsType = "monie-lock" | "monie-target";

type SavingsFormProps = {
    savingsType: SavingsType;
    apiEndpoint: string;
};


const savingsSchema = z.discriminatedUnion("savingsType", [
    z.object({
        savingsType: z.literal("monie-lock"),
        name: z.string().min(1, "Enter a name for your savings"),
        amount: z.number().min(5000, "Minimum amount is ₦5,000"),
        startDate: z.string().min(1, "Select a start date"),
        duration: z.string().min(1, "Select a duration"),
    }),

    z.object({
        savingsType: z.literal("monie-target"),
        name: z.string().min(1, "Enter a name for your savings"),
        amount: z.number().min(5000, "Minimum amount is ₦5,000"),
        duration: z.string().min(1, "Select a duration"),
    }),
]);

type SavingsFormData = z.infer<typeof savingsSchema>;


const durationOptions = [
    { label: "1 Month", value: "1m" },
    { label: "3 Months", value: "3m" },
    { label: "6 Months", value: "6m" },
    { label: "12 Months", value: "12m" },
];


export default function SavingsForm({
    savingsType,
    apiEndpoint,
}: SavingsFormProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState<string>();
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<SavingsFormData>({
        resolver: zodResolver(savingsSchema),
        mode: "onChange",
        defaultValues: {
            savingsType,
            amount: 0,       // start with 0
            duration: "",    // must exist for string fields
            name: "",
            startDate: "",   // only needed for monie-lock
        },
    });

    const handleSelectDuration = (value: string) => {
        setSelectedDuration(value);
        setValue("duration", value, { shouldValidate: true });
        setIsModalOpen(false);
    };

    const onSubmit = async (data: SavingsFormData) => {
        console.log("Payload:", data);

        // await fetch(apiEndpoint, {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(data),
        // });

        setIsSuccessOpen(true);
        reset();
    };

    const pageTitle =
        savingsType === "monie-lock" ? "Monie Lock" : "Monie Target";

    const isMonieLock = savingsType === "monie-lock";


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
                            setValueAs: (v) => (v === "" ? undefined : Number(v)),
                        })}
                        placeholder="00.00"
                        className="w-full rounded-lg border px-3 py-3 text-sm"
                    />
                    {errors.amount && (
                        <span className="text-red-500 text-sm">
                            {errors.amount.message}
                        </span>
                    )}
                </div>


                <div className="flex bg-[#E9EFF6] p-2 rounded-lg px-3">
                    <Image src="/icons/info 1.svg" alt="info" width={15} height={15} />
                    <p className="text-sm text-[#2A2D7C] ml-2">
                        Interest will be calculated automatically
                    </p>
                </div>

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

                <div>
                    <label className="text-sm font-poppins text-gray-700">
                        How long
                    </label>
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="w-full rounded-lg border px-3 py-3 flex justify-between items-center text-sm"
                    >
                        <span>
                            {selectedDuration
                                ? durationOptions.find((d) => d.value === selectedDuration)?.label
                                : "Select duration"}
                        </span>
                        <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                    </button>
                    {errors.duration && (
                        <span className="text-red-500 text-sm">
                            {errors.duration.message}
                        </span>
                    )}
                </div>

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
                message={`${pageTitle} has been successfully created.`}
                actionLabel="Back"
                actionHref="/dashboard/savings"
                iconSrc="/icons/success.svg"
            />
        </div>
    );
}
