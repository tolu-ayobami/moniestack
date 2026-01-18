"use client";
import { use } from "react";
import HeaderWithBack from "@/components/HeaderwithBack";
import { useRouter } from "next/navigation";
import { transactions } from '@/utils/transaction';
import Image from 'next/image';


export default function TransactionReceiptPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = use(params);

    const data = transactions.find(x => x.id === Number(id))

    const formatDateYMD = (iso?: string | null) => {
        if (!iso) return "";
        const d = new Date(iso);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = d.getHours();
        const minutes = String(d.getMinutes()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const hours12 = String((hours % 12) || 12).padStart(2, '0');
        return `${y}-${m}-${day} ${hours12}:${minutes} ${ampm}`;
    };

    const router = useRouter();

    return (
        <div className="">
            <HeaderWithBack title="Receipt" subtitle="Lorem ipsum dolor acrt" />

            <div className="h-screen bg-gray-50 px-2">

                <div className=" rounded-lg p-4 space-y-4 ">
                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">You sent</p>
                        <p className="font-semibold">{data?.amount}</p>
                    </div>

                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">Recipient</p>
                        <p className="font-medium">Tolulope Afolayan</p>
                    </div>

                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">Recipient Bank</p>
                        <div className="flex justify-between items-center">
                            <p className="font-medium">GTBank </p>
                            <div className="flex gap-1 items-center">
                                <div className="flex flex-col ">
                                    <p className="text-xs text-gray-500">Account Number</p>
                                    <p className="text-xs">4523412934</p>
                                </div>
                                <Image src="/icons/Copy1.svg" alt="copy" width={20} height={20} />
                            </div>
                        </div>
                    </div>

                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">Transaction Reference</p>
                        <div className="flex justify-between items-center">
                            <p className="font-medium">27972382795589233</p>
                            <Image src="/icons/Copy1.svg" alt="copy" width={20} height={20} />
                        </div>

                    </div>

                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">Status</p>
                        <p className={`${data?.status === "success" ? "text-green-500" : "text-red-500"} font-medium`}>{data?.status}</p>
                    </div>

                    <div className="border-b-[1px] py-2">
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-medium">{formatDateYMD(data?.createdAt)}</p>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 right-0 flex items-center justify-center gap-3 px-3 pb-6">
                    <button
                        onClick={() => router.push("/dashboard/wallet/transfertobank")}
                        className="flex w-44 items-center justify-center gap-2 rounded-md border border-gray-600 py-2"
                    >
                        <Image src="/icons/Send.svg" alt="transfer" width={20} height={20} />
                        Transfer Again
                    </button>

                    <button className="flex w-44 items-center justify-center rounded-md bg-[#0D1227] py-2 text-white">
                        Share receipt
                    </button>
                </div>

            </div>


        </div>
    );
}
