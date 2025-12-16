"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'react-toastify'
import { useRouter } from "next/navigation";


export const TransferModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
    isOpen,
    onClose,
}) => {
    const router = useRouter()

    if (!isOpen) return null;
    return (
        <div onClick={onClose} className="fixed inset-0 flex items-end justify-center z-50 backdrop-blur-sm px-1">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">

                <div className="flex justify-center mb-3">
                    <div className="w-10 h-1 bg-gray-300 rounded-full" />
                </div>

                <h2 className="text-md font-semibold text-center text-[#2A2D7C]">
                   Transfer options
                </h2>
                    <div className="flex mt-6 flex-col gap-4">
                        <div onClick={() => router.push("/dashboard/wallet/transfertobank")}   className="flex items-center gap-3  bg-[#F4F4F8]  p-5 rounded-lg">
                            <span className="text-[#0D1227] font-poppins text-sm">Transfer to bank</span>
                        </div>

                        <div onClick={() => router.push("/dashboard/wallet/transfertocontact")}  className="flex items-center gap-3 bg-[#F4F4F8] p-5 rounded-lg">
                            <span className="text-[#0D1227] font-poppins text-sm">Transfer to phone number(Bulk transfer)</span>
                        </div>
                    </div>
            </div>
        </div>
    );
};
