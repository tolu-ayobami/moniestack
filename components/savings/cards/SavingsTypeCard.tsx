"use client";
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

    const router = useRouter()

    return (
        <Link href={link}>
            <div
                className="p-5 rounded-xl mb-5 cursor-pointer"
                style={{ backgroundColor: bgColor, border: `1px solid ${borderColor}` }}
            >
                <div className="flex justify-between items-center">
                    <div className="flex gap-2 items-center">
                        <p className="font-poppins font-semibold text-[#2A2D7C] text-sm">{title}</p>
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

                    <div
                        className="rounded-lg p-1 flex justify-center items-center w-fit"
                        style={{ backgroundColor: rateBg }}
                    >
                        <p className="text-[#14AE5C] text-[8px] font-poppins">{rate}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-5">
                    <div className=" flex flex-col gap-3">
                        <div>
                            <p className="font-poppins text-[10px] text-[#2A2D7C]">Amount saved</p>
                            <p className="font-semibold font-poppins">
                                {showAmount ? `₦${amountSaved.toLocaleString()}` : "****"}
                            </p>
                        </div>
                         
                        <button 
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                router.push(`/dashboard/savings/${title}/${id}/add`);
                            }}  className="w-32 bg-[#D2DDE3] flex gap-2 items-center justify-center rounded-lg px-4 py-2">
                                <p className="font-poppins text-[12px]">Add</p>
                                <Image src="/icons/add-circle.svg" alt="add" width={20} height={20} />
                            </button>
                        
                    </div>

                    <div className=" flex flex-col gap-3">
                        <div>
                            <p className="font-poppins text-[10px] text-[#2A2D7C]">Interest earned</p>
                            <p className="font-semibold font-poppins">
                                {showAmount ? `₦${interestEarned.toLocaleString()}` : "****"}
                            </p>
                        </div>


                        <button className="w-32 bg-[#D2DDE3] flex gap-2 items-center justify-center rounded-lg px-4 py-2">
                            <p className="font-poppins text-[12px]">Withdraw</p>
                            <Image src="/icons/arrow-down.svg" alt="withdraw" width={23} height={23} />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
