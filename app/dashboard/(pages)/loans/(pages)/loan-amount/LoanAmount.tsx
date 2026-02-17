"use client";

import React, { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { SelectModal } from "@/components/modals/Durationmodal";
import { toast } from 'react-toastify';
import { createLoanSchema, LoanFormData } from "@/components/loans/Schemas";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import HeaderWithBack from "@/components/HeaderwithBack";
import { ScheduleModal } from "@/components/loans/modals/repayment_shedule";
import { NoticeModal } from "@/components/loans/modals/noticemodal";
import DateInput from "@/components/Datepicker";
import dayjs from "dayjs";


const loanDurations = ["1 month", "3 months", "6 months", "12 months"];

const min = 5000;
const max = 30000;
const eligible = 25000;

// Interest rate
const INTEREST_RATE = 0.07; // 7% interest

const loanSchema = createLoanSchema(min, max);

interface RepaymentScheduleItem {
    month: number;
    amount: number;
}

const LoanPage: React.FC = () => {

    const searchParams = useSearchParams();
    {/*
const min = Number(searchParams.get("min"));
const max = Number(searchParams.get("max"));
const eligible = Number(searchParams.get("eligible"));
*/}
    const router = useRouter();
    const [isDurationModalOpen, setIsDurationModalOpen] = useState(false);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

    const [isNoticeOpen, setIsNoticeOpen] = useState(false);

    const { register, handleSubmit, watch, control, setValue, formState: { errors, isSubmitting } } =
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

    // Calculate repayment schedule
    const repaymentSchedule = useMemo(() => {
        if (!watchAmount || !watchDuration) return [];

        const amount = Number(watchAmount);
        const months = parseInt(watchDuration);
        const totalWithInterest = amount + (amount * INTEREST_RATE);
        const monthlyPayment = Math.round(totalWithInterest / months);

        return Array.from({ length: months }, (_, index) => ({
            month: index + 1,
            amount: monthlyPayment,
        }));
    }, [watchAmount, watchDuration]);

    const onSubmit = async (data: LoanFormData) => {
        const loanAmountNum = Number(data.loanAmount);
        console.log("Submitting", {
            ...data,
            loanAmount: loanAmountNum,
            repaymentSchedule
        });
        toast.success("Successful");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsNoticeOpen(true)
    };

    return (
        <div className="">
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
                            className="border-border border bg-card px-3 py-3 rounded-lg outline-none"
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
                            className="w-full border-border border px-3 py-3 rounded-lg text-left flex justify-between items-center bg-card"
                        >
                            <span className={watchDuration ? "text-foreground" : "text-gray-400"}>
                                {watchDuration || "Select duration"}
                            </span>
                            <ChevronDownIcon className="w-5 h-5 text-foreground" />
                        </button>
                        {errors.duration && (
                            <span className="text-red-500 text-sm">{errors.duration.message}</span>
                        )}
                    </div>


                    <DateInput
                        name="repaymentDate"
                        label="Repayment Start Date"
                        control={control}
                        error={errors.repaymentDate}
                        minDate={dayjs()}
                    />


                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-poppins">Repayment Schedule</label>
                        <button
                            type="button"
                            onClick={() => watchDuration && setIsScheduleModalOpen(true)}
                            disabled={!watchDuration}
                            className="w-full border-border border px-3 py-3 rounded-lg text-left flex justify-between items-center bg-card "
                        >
                            <span className={watchDuration ? "text-foreground" : "text-gray-400"}>
                                {watchDuration ? `${watchDuration.split(' ')[0]} months` : "Select duration first"}
                            </span>
                            <ChevronDownIcon className="w-5 h-5 text-foreground" />
                        </button>
                    </div>

                    <div className="mt-10">
                        <PrimaryButton type="submit" loading={isSubmitting}>
                            Continue
                        </PrimaryButton>
                    </div>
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


                <ScheduleModal
                    isOpen={isScheduleModalOpen}
                    onClose={() => setIsScheduleModalOpen(false)}
                    duration={watchDuration}
                    schedule={repaymentSchedule}
                />
            </div>

            <NoticeModal isOpen={isNoticeOpen} onClose={() => setIsNoticeOpen(false)} />
        </div>
    );
};

export default LoanPage;