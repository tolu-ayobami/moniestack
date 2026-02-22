"use client";
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDownCircle, PlusCircle } from "lucide-react";

type SavingsTypeCardProps = {
    id: number;
    title: string;
    bgColor: string;
    borderColor: string;
    rate: string;
    rateBg: string;
    amountSaved: number;
    interestEarned: number;
    showAmount: boolean;
    toggleShow: (id: number) => void;
    link: string;
};

export default function SavingsTypeCard({
    id,
    title,
    bgColor,
    borderColor,
    rate,
    rateBg,
    amountSaved,
    interestEarned,
    showAmount,
    toggleShow,
    link,
}: SavingsTypeCardProps) {
    const router = useRouter();

    return (
        <Link href={link}>
            <div className="p-5 border rounded-xl mb-5 cursor-pointer bg-[#E4F3F7] dark:bg-card border-[#67C999] dark:border-border">
                <div className="flex justify-between items-center">
                    <div className="flex gap-2 items-center">
                        <p className="font-poppins font-semibold text-foreground text-sm">{title}</p>
                        <span
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleShow(id);
                            }}
                            className="cursor-pointer"
                        >
                            {showAmount ? <FaEye /> : <FaEyeSlash />}
                        </span>
                    </div>

                    <div className="bg-[#D2ECE7] dark:bg-background rounded-lg p-1 border border-border flex justify-center items-center w-fit">
                        <p className="text-[#14AE5C] dark:text-foreground text-[8px] font-poppins">{rate}</p>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-5">
                    <div className="flex flex-col gap-3">
                        <div>
                            <p className="font-poppins text-[10px] text-foreground">Amount saved</p>
                            <p className="font-semibold font-poppins">
                                {showAmount ? `₦${amountSaved.toLocaleString()}` : "****"}
                            </p>
                        </div>

                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                router.push(`/dashboard/savings/${title}/${id}/add`);
                            }}
                            className="w-32 bg-[#D2DDE3] dark:bg-background flex gap-2 items-center justify-center rounded-lg px-4 py-2"
                        >
                            <p className="font-poppins text-[12px] text-foreground dark:text-card-foreground">Add</p>
                            <PlusCircle size={18} />
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div>
                            <p className="font-poppins text-[10px] text-foreground">Interest earned</p>
                            <p className="font-semibold font-poppins">
                                {showAmount ? `₦${interestEarned.toLocaleString()}` : "****"}
                            </p>
                        </div>

                        <button
                            className="w-32 bg-[#D2DDE3] dark:bg-background flex gap-2 items-center justify-center rounded-lg px-4 py-2"
                        >
                            <p className="font-poppins text-[12px] text-foreground dark:text-card-foreground">Withdraw</p>
                            <ArrowDownCircle size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}