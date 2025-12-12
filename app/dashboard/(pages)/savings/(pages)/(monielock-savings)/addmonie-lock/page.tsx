"use client"
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SelectModal } from "@/components/loans/modals/Durationmodal"
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import { SuccessModal } from "@/components/modals/successmodal";

const cardSchema = z.object({
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, { message: "Minimum eligible amount is ₦5,000" })
        .max(1000000, { message: "Maximum amount is ₦1,000,000" }),
    duration: z.string().min(1, "Please select a duration"),
    name: z.string().min(1, "Enter a name for your savings"),
    startDate: z.string().min(1, "Select a start date"),
});

type CardFormData = z.infer<typeof cardSchema>;

const durationOptions = [
    { label: "1 Month", value: "1m", percent: "2%" },
    { label: "3 Months", value: "3m", percent: "5%" },
    { label: "6 Months", value: "6m", percent: "7%" },
    { label: "12 Months", value: "12m", percent: "10%" },
];

export default function Page() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDuration, setSelectedDuration] = useState<string | undefined>();


     const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CardFormData>({
        resolver: zodResolver(cardSchema),
        mode: "onChange",
    });

    const onSubmit = (data: CardFormData) => {
        console.log("Form data:", data);
        setIsSuccessOpen(true)

    };

    const handleSelectDuration = (value: string) => {
        setSelectedDuration(value);
        setValue("duration", value, { shouldValidate: true });
    };

    return (
        <div className="px-4 pb-6 pt-8">
            <HeaderWithBack title="Monie Lock" subtitle="Lorem ipsum dolor acrt" />

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-4">

                <div className="flex flex-col space-y-1">
                    <label className="text-sm text-gray-700 font-poppins">Name your savings</label>
                    <input
                        type="text"
                        {...register("name")}
                        placeholder="Enter savings name"
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                </div>


                <div className="flex flex-col space-y-1">
                    <label className="text-sm text-gray-700 font-poppins">Amount to Lock</label>
                    <input
                        type="text"
                        {...register("amount", {
                            setValueAs: (v) => (v === "" || isNaN(Number(v)) ? undefined : Number(v)),
                        })}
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
                    <label className="text-sm text-gray-700 font-poppins">Start Date</label>
                    <input
                        type="date"
                        {...register("startDate")}
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.startDate && <span className="text-red-500 text-sm">{errors.startDate.message}</span>}
                </div>




                <div className="flex flex-col space-y-1 mb-10">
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
                onClose={() => {
                    setIsSuccessOpen(false);
                }}
                title="Savings Created"
                message="Lorem ipsum dolor sit amet, consectetur adipiscing elit dictum tristique"
                actionLabel="Back"
                actionHref="/dashboard/savings/monie-lock"
                iconSrc="/icons/success.svg"
            />
        </div>
    );
}
