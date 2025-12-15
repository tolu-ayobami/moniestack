"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { SelectModal } from "@/components/loans/modals/Durationmodal";
import { toast } from 'react-toastify';
import { createLoanSchema, LoanFormData } from "@/components/loans/Schemas";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import HeaderWithBack from "@/components/HeaderwithBack";

const loanDurations = ["1 month", "3 months", "6 months", "12 months"];

const min = 5000;
const max = 30000;
const eligible = 25000;

const loanSchema = createLoanSchema(min, max);

const LoanPage: React.FC = () => {

    const searchParams = useSearchParams();
    {/*
const min = Number(searchParams.get("min"));
const max = Number(searchParams.get("max"));
const eligible = Number(searchParams.get("eligible"));
*/}
    const router = useRouter();
    const [isDurationModalOpen, setIsDurationModalOpen] = useState(false);

    const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } =
        useForm<LoanFormData>({
            resolver: zodResolver(loanSchema),
            mode: "onChange",
            defaultValues: {
                loanAmount: eligible.toString(),
                duration: "",
                repaymentDate: "",
            },
        });

    const watchAmount = watch("loanAmount");
    const watchDuration = watch("duration");

    const onSubmit = async (data: LoanFormData) => {
        const loanAmountNum = Number(data.loanAmount);
        console.log("Submitting", { ...data, loanAmount: loanAmountNum });
        toast.success("Successful");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        router.push("/dashboard/loans/loan-repayment");
    };

    return (
        <div className="pt-4">
            <HeaderWithBack
                title="Loan Amount"
                subtitle="Input the amount of your loan"
            />
        <div className="max-w-md mx-auto px-4 pb-6">
            
            <div className="relative bg-[#2A2D7C] rounded-lg shadow-md p-6 mt-10 mb-6">
                <div className="absolute top-[-20px] right-[100px] text-sm w-fit text-gray-600 bg-black p-2 rounded-3xl m-auto">
                    <h2 className="font-medium text-sm text-center text-white">ELIGIBLE AMOUNT</h2>
                </div>

                <p className="text-gray-600 text-center text-2xl text-white font-poppins">
                    <span className="font-medium">₦{eligible.toLocaleString()}</span>
                </p>
                <div className="text-sm w-fit text-gray-600 bg-white p-2 rounded-3xl m-auto">
                    Minimum Entry - <span className="font-medium text-sm">₦{min.toLocaleString()}</span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-poppins">Loan Amount</label>
                    <input
                        type="number"
                        min={min}
                        max={max}
                        placeholder={`₦${min.toLocaleString()} - ₦${max.toLocaleString()}`}
                        className="border px-3 py-3 rounded-lg outline-none"
                        {...register("loanAmount")}
                    />
                    {errors.loanAmount && (
                        <span className="text-red-500 text-sm">{errors.loanAmount.message}</span>
                    )}
                    {watchAmount &&
                        Number(watchAmount) >= min &&
                        Number(watchAmount) <= max &&
                        !errors.loanAmount && (
                            <span className="text-green-600 text-sm">
                                Amount is within your eligibility
                            </span>
                        )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-poppins">Loan Duration</label>
                    <button
                        type="button"
                        onClick={() => setIsDurationModalOpen(true)}
                        className="w-full border px-3 py-3 rounded-lg text-left flex justify-between items-center bg-white"
                    >
                        <span className={watchDuration ? "text-black" : "text-gray-400"}>
                            {watchDuration || "Select duration"}
                        </span>
                        <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                    </button>
                    {errors.duration && (
                        <span className="text-red-500 text-sm">{errors.duration.message}</span>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-poppins">Repayment Start Date</label>
                    <input
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        className="border px-3 py-3 rounded-lg outline-none"
                        {...register("repaymentDate")}
                    />
                    {errors.repaymentDate && (
                        <span className="text-red-500 text-sm">{errors.repaymentDate.message}</span>
                    )}
                </div>

                <PrimaryButton type="submit" loading={isSubmitting}>
                    Apply
                </PrimaryButton>
            </form>

            <SelectModal
                isOpen={isDurationModalOpen}
                onClose={() => setIsDurationModalOpen(false)}
                options={loanDurations}
                selected={watchDuration}
                onSelect={(duration) =>
                    setValue("duration", duration, { shouldValidate: true })
                }
            />
        </div>
        </div>
    );
};

export default LoanPage;
