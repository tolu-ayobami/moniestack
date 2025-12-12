"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SuccessModal } from "@/components/modals/successmodal";
import RHFListbox from "@/components/RhflistBox";
import Image from "next/image";

const cardSchema = z.object({
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, { message: "Minimum eligible amount is ₦5,000" })
        .max(1000000, { message: "Maximum amount is ₦1,000,000" }),
    duration: z
        .string({ message: "Please select a duration" })
        .min(1, { message: "Please select a duration" }),
});

type CardFormData = z.infer<typeof cardSchema>;


const durations = ["1 Month", "3 Months", "6 Months", "12 Months"];


export default function Page() {
    const router = useRouter();
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<CardFormData>({
        resolver: zodResolver(cardSchema),
        defaultValues: {
            amount: undefined,
            duration: "",      
        },
        mode: "onChange",
    });

    const onSubmit = (data: CardFormData) => {
        console.log("Card data submitted:", data);
        setIsSuccessOpen(true);
    };

    return (
        <div className="px-4 pb-6 pt-8">
            <HeaderWithBack title="Auto Save" subtitle="Input saving amount" />

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">

                <div className="flex flex-col space-y-1">
                    <label className="text-sm text-gray-700 font-poppins">Amount to save</label>
                    <input
                        type="text"
                        {...register("amount", {
                            setValueAs: (v) => {
                                if (v === "" || isNaN(Number(v))) return undefined;
                                return Number(v);
                            },
                        })}
                        placeholder="00.00"
                        className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
                    />
                    {errors.amount && (
                        <span className="text-red-500 text-sm">{errors.amount.message}</span>
                    )}
                </div>

                <div className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-1 mb-12 px-3">
                    <div className="flex gap-3">
                        <Image src="/icons/info 1.svg" alt="ticket" width={15} height={15} />
                        <p className="text-sm text-[#2A2D7C]">
                            You will earn <span className="font-poppins font-semibold">₦ 0.00</span> daily
                        </p>
                    </div>
                </div>

                <RHFListbox
                    control={control}
                    name="duration"
                    label=" Duration"
                    placeholder="Choose duration"
                    options={durations}
                    errors={errors}
                />

                <PrimaryButton type="submit"  loading={isSubmitting}>
                    Continue
                </PrimaryButton>
            </form>

            <SuccessModal
                isOpen={isSuccessOpen}
                onClose={() => {
                    setIsSuccessOpen(false);
                    router.push("/dashboard");
                }}
                title="Savings Created"
                message="Lorem ipsum dolor sit amet, consectetur adipiscing elit dictum tristique"
                actionLabel="Back"
                actionHref="/dashboard/savings"
                iconSrc="/icons/success.svg"
            />
        </div>
    );
}
