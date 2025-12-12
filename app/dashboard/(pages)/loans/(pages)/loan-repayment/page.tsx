"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams, } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ClipLoader from "react-spinners/ClipLoader";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { SelectModal } from "@/components/loans/modals/Durationmodal";
import { toast } from 'react-toastify'
import { Listbox } from "@headlessui/react";
import { NoticeModal } from "@/components/loans/modals/noticemodal";
import HeaderWithBack from "@/components/HeaderwithBack";
import { repayloanFormData, loanSchema } from "@/components/loans/Schemas";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";


const loanDurations = ["1 month", "3 months", "6 months"];

const loanDurationOptions = loanDurations.map(d => ({
    label: d,
    value: d,
}));

const loanDurationsWithPrice = [
    { label: "1st month", price: 50000 },
    { label: "2nd months", price: 150000 },
    { label: "3rd months", price: 300000 },
    { label: "4th months", price: 600000 },
    { label: "5th months", price: 700000 },
    { label: "6th months", price: 800000 },
];

const LoanPage: React.FC = () => {

    const router = useRouter();

    const [isDurationModalOpen, setIsDurationModalOpen] = useState(false);

    const [isNoticeOpen, setIsNoticeOpen] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        watch,
        setValue,
        formState: { errors, isSubmitting, isValid },
    } = useForm<repayloanFormData>({
        resolver: zodResolver(loanSchema),
        mode: "onChange",
        defaultValues: {
            duration: "",
            repaymentDate: "",
            repaymentSchedule: null,
        },
    });

    const watchDuration = watch("duration");

    const onSubmit = async (data: repayloanFormData) => {
        toast.success("successfull")
        console.log(data)
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsNoticeOpen(true)
    };


    return (
        <div className=" px-4 pb-6 max-w-md mx-auto pt-6">
            <HeaderWithBack
                title="Loan Amount"
                subtitle="Input the amount of your loan"
            />

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 mt-12">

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
                        className="border px-3 py-3 rounded-lg outline-none"
                        min={new Date().toISOString().split("T")[0]}
                        {...register("repaymentDate")}
                    />
                    {errors.repaymentDate && (
                        <span className="text-red-500 text-sm">{errors.repaymentDate.message}</span>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-poppins">Repayment Schedule</label>
                    <Controller
                        name="repaymentSchedule"
                        control={control}
                        render={({ field }) => (
                            <Listbox value={field.value || { label: "", price: 0 }} onChange={field.onChange}>
                                <div className="relative">
                                    <Listbox.Button className="w-full border px-3 py-2 rounded-lg bg-[#DFF5FD] text-left flex justify-between">
                                        {field.value
                                            ? `${field.value.label} - ₦${field.value.price.toLocaleString()}`
                                            : "Select schedule"}
                                        <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                                    </Listbox.Button>


                                    <Listbox.Options className="absolute mt-1 w-full bg-white border border-[#2A2D7C] border-[0.5px] mb-20 shadow-md z-10">
                                        {loanDurationsWithPrice.map((item) => (
                                            <Listbox.Option
                                                key={item.label}
                                                value={item}
                                                className="cursor-pointer bg-[#DFF5FD] border border-b border-dashed px-3 py-2"
                                            >
                                                {({ active, selected }) => (
                                                    <div
                                                        className={`flex justify-between p-2   ${active ? '' : ''}`}
                                                    >
                                                        <span className="font-poppins text-[#2A2D7C]">{item.label}</span>
                                                        <span className="text-[#2A2D7C] font-poppins font-semibold">₦{item.price.toLocaleString()}</span>
                                                    </div>
                                                )}
                                            </Listbox.Option>
                                        ))}
                                    </Listbox.Options>

                                </div>
                            </Listbox>
                        )}
                    />

                    {errors.repaymentSchedule && (
                        <span className="text-red-500 text-sm">{errors.repaymentSchedule.message}</span>
                    )}
                </div>

                <PrimaryButton type="submit" loading={isSubmitting}>
                    Next
                </PrimaryButton>

            </form>

            <SelectModal
                isOpen={isDurationModalOpen}
                onClose={() => setIsDurationModalOpen(false)}
                options={loanDurationOptions}
                selected={watchDuration}
                onSelect={(duration) => setValue("duration", duration, { shouldValidate: true })}
            />

            <NoticeModal isOpen={isNoticeOpen} onClose={() => setIsNoticeOpen(false)} />
        </div>
    );
};

export default LoanPage;