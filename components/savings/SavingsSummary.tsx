"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import Image from "next/image";

type SavingsType = "monie-lock" | "monie-target";

type SavingsSummaryProps = {
    savingsType: SavingsType;
    data: {
        name: string;
        amount: number;
        startDate?: string;
        duration: string;
        interestRate: number;
        withholdingTax: number;
        totalValue: number;
    };
    onConfirm: () => void;
    isSubmitting?: boolean;
};

const durationLabels: Record<string, string> = {
    "1m": "1 Month",
    "3m": "3 Months",
    "6m": "6 Months",
    "12m": "12 Months",
};

export default function SavingsSummary({
    savingsType,
    data,
    onConfirm,
    isSubmitting = false,
}: SavingsSummaryProps) {
    const router = useRouter();
    const isMonieLock = savingsType === "monie-lock";

    return (
        <div className="h-vh  pb-8">
            <div className="w-full">
               
                <div className="mt-10 pb-6">
                  
                    <div className="bg-[#EFF2F7] rounded-lg p-2 mb-4 flex items-center justify-between">
                        <div className="flex items-center  gap-3">
                             <Image src="/icons/ticket.svg" alt="ticket" width={15} height={15} />
                            <span className="text-sm text-gray-600">Target Amount</span>
                        </div>
                        <span className="text-lg font-bold text-[#2A2D7C]">
                            ₦ {data.amount.toLocaleString()}
                        </span>
                    </div>

                  
                    <div className="bg-white border border-[#2A2D7C] rounded-2xl p-5">
                       
                        <div className="flex justify-between items-center py-3 border-b border-dashed border-gray-200">
                            <span className="text-sm text-[#2A2D7C]">Target name</span>
                            <span className="text-sm font-bold text-indigo-900">
                                {data.name}
                            </span>
                        </div>

                        
                        {isMonieLock && data.startDate && (
                            <div className="flex justify-between items-center py-3 border-b border-dashed border-gray-200">
                                <span className="text-sm text-[#2A2D7C]">Start date</span>
                                <span className="text-sm font-bold text-indigo-900">
                                    {new Date(data.startDate).toLocaleDateString()}
                                </span>
                            </div>
                        )}

                        <div className="flex justify-between items-center py-3 border-b border-dashed border-gray-200">
                            <span className="text-sm text-[#2A2D7C]">Duration</span>
                            <span className="text-sm font-bold text-indigo-900">
                                {durationLabels[data.duration] || data.duration}
                            </span>
                        </div>

                
                        <div className="flex justify-between items-center py-3 border-b border-dashed border-gray-200">
                            <span className="text-sm text-[#2A2D7C]">Interest rate</span>
                            <span className="text-sm font-bold text-indigo-900">
                                {data.interestRate}%
                            </span>
                        </div>

                     
                        <div className="flex justify-between items-center py-3 border-b border-dashed border-gray-200">
                            <span className="text-sm text-[#2A2D7C]">Withholding tax</span>
                            <span className="text-sm font-bold text-indigo-900">
                                ₦ {data.withholdingTax.toLocaleString()}
                            </span>
                        </div>

                        
                        <div className="flex justify-between items-center py-3">
                            <span className="text-sm text-[#2A2D7C]">Total Value</span>
                            <span className="text-sm font-bold text-indigo-900">
                                ₦ {data.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
                    <PrimaryButton onClick={onConfirm} loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </div>
            </div>
        </div>
    );
}