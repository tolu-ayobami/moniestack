"use client";
import { use, useState } from "react";
import HeaderWithBack from "@/components/HeaderwithBack";
import { useRouter } from "next/navigation";
import { transactions } from '@/utils/transaction';
import Image from 'next/image';
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";


export default function TransactionReceiptPage({
    params,
}: {
    params: Promise<{ id: string }>

}) {
    const { id } = use(params)

    const data = transactions.find(x => x.id === Number(id));
    const router = useRouter();
    const [showShareModal, setShowShareModal] = useState(false);
    const receiptRef = useRef<HTMLDivElement>(null);


    const isDebit = data?.type === "Withdrawal";

    const downloadImage = async () => {
        if (!receiptRef.current) return;

        // Hide all copy buttons before capturing
        const copyButtons = receiptRef.current.querySelectorAll('.copy-button');
        copyButtons.forEach((btn) => {
            (btn as HTMLElement).style.display = 'none';
        });

        const canvas = await html2canvas(receiptRef.current, {
            scale: 2,
            backgroundColor: "#ffffff",
        });

        // Show copy buttons again
        copyButtons.forEach((btn) => {
            (btn as HTMLElement).style.display = 'block';
        });

        const imgData = canvas.toDataURL("image/png");

        const link = document.createElement("a");
        link.href = imgData;
        link.download = `receipt-${id}.png`;
        link.click();
    };


    const downloadPDF = async () => {
        if (!receiptRef.current) return;

        // Hide all copy buttons before capturing
        const copyButtons = receiptRef.current.querySelectorAll('.copy-button');
        copyButtons.forEach((btn) => {
            (btn as HTMLElement).style.display = 'none';
        });

        const canvas = await html2canvas(receiptRef.current, {
            scale: 2,
            backgroundColor: "#ffffff",
        });

        // Show copy buttons again
        copyButtons.forEach((btn) => {
            (btn as HTMLElement).style.display = 'block';
        });

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [canvas.width, canvas.height],
        });

        pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save(`receipt-${id}.pdf`);
    };


    const formatDateYMD = (iso?: string | null) => {
        if (!iso) return "";
        const d = new Date(iso);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = d.getHours();
        const minutes = String(d.getMinutes()).padStart(2, '0');
        const seconds = String(d.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const hours12 = String((hours % 12) || 12).padStart(2, '0');
        return `${y}-${m}-${day} ${hours12}:${minutes}:${seconds}`;
    };

    const handleTransferAgain = () => {
        if (!data) return;

        const transferData = {
            accountNumber: '4523412934',
            bankName: 'GTBank',
            accountName: 'Tolulope Afolayan',
            amount: data.amount,
            remark: 'Gift',
        };

        console.log(' STORING this data:', transferData);

        sessionStorage.setItem('transferData', JSON.stringify(transferData));
        router.push('/dashboard/wallet/transfertobank');
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <HeaderWithBack title="Receipt" subtitle="Lorem ipsum dolor acrt" />


            <div className="flex-1 overflow-y-auto pb-24">
                <div
                    ref={receiptRef}
                    className="bg-background px-4 py-4"
                >
                    <div className="rounded-lg p-4 space-y-4">

                        <div className="border-b-[1px] pb-4">
                            <div className={`flex items-center gap-2 px-3 py-1 rounded-md mb-3 w-fit ${isDebit ? 'bg-orange-50' : 'bg-green-50'
                                }`}>
                                <Image
                                    src={isDebit ? "/icons/up.svg" : "/icons/down.svg"}
                                    alt="arrow"
                                    width={10}
                                    height={10}
                                />
                                <div className="">
                                    <span className="text-[#2A2D7C] text-sm font-medium">
                                        {isDebit ? "DEBIT" : "CREDIT"}
                                    </span>
                                </div>
                            </div>
                            <p className="font-semibold text-foreground text-lg">₦{data?.amount}</p>
                        </div>

                        <div className="border-b-[1px] py-2">
                            <p className="text-sm text-gray-500">{isDebit ? "Recipient Details" : "Sender"}</p>
                            <p className="font-semibold text-foreground">{data?.accountName}</p>

                        </div>

                        {/* Balance before & after (DEBIT only) */}
                        {isDebit && (
                            <div className="border-b-[1px] py-2">
                                <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500">Balance before</p>
                                        <p className="font-semibold text-foreground">₦86,000</p>
                                    </div>
                                    <div className="w-[3px] h-5 bg-gray-300 rounded"></div>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500">Balance after</p>
                                        <p className="font-semibold text-foreground">₦27,750</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Recipient Bank (CREDIT only - simple) */}
                        {!isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Recipient Bank</p>
                                <p className="font-semibold text-foreground">{data?.bankName}</p>
                            </div>
                        )}

                        {/* Remark */}
                        <div className="border-b-[1px] py-2">
                            <p className="text-sm text-gray-500">Remark</p>
                            <p className="font-semibold text-foreground">Gift</p>
                        </div>

                        {/* Recipient Bank with Account Number (DEBIT only) */}
                        {isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Recipient Bank</p>
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-foreground">{data?.bankName}</p>

                                    <div className="flex gap-2 items-center">
                                        <div className="flex flex-col">
                                            <p className="text-xs text-gray-500">Account Number</p>
                                            <p className="text-xs">4523412934</p>
                                        </div>
                                        <button
                                            onClick={() => copyToClipboard('4523412934')}
                                            className="copy-button"
                                        >
                                            <Image src="/icons/Copy1.svg" alt="copy" width={18} height={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Transaction Type (CREDIT first) */}
                        {!isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Transaction Type</p>
                                <p className="font-semibold text-foreground">Transfer</p>
                            </div>
                        )}

                        {/* Status (DEBIT only) */}
                        {isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Status</p>
                                <p className={`${data?.status === "success" ? "text-green-500" : "text-red-500"} font-semibold capitalize`}>
                                    {data?.status}
                                </p>
                            </div>
                        )}

                        {/* Date */}
                        <div className="border-b-[1px] py-2">
                            <p className="text-sm text-gray-500">Date</p>
                            <p className="font-semibold text-foreground">{formatDateYMD(data?.createdAt)}</p>
                        </div>

                        {/* Transaction Type (DEBIT) */}
                        {isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Transaction Type</p>
                                <p className="font-semibold text-foreground">Deposit</p>
                            </div>
                        )}

                        {/* Transaction Reference (CREDIT only) */}
                        {!isDebit && (
                            <div className="border-b-[1px] py-2">
                                <p className="text-sm text-gray-500">Transaction Reference</p>
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-foreground">279723627955692323</p>
                                    <button
                                        onClick={() => copyToClipboard('279723627955692323')}
                                        className="copy-button"
                                    >
                                        <Image src="/icons/Copy1.svg" alt="copy" width={18} height={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Buttons - Fixed at bottom */}
            <div className="fixed bottom-0 left-0 right-0 flex items-center justify-center gap-3 px-4 py-4 bg-background border-t border-gray-200">
                <button
                    onClick={handleTransferAgain}
                    className="flex w-44 items-center justify-center gap-2 rounded-lg bg-[#07187A] py-3 text-white"
                >
                    <Image src="/icons/Send.svg" alt="transfer" width={20} height={20} />
                    {isDebit ? "Transfer Again" : "Transfer Back"}
                </button>

                <button
                    onClick={() => setShowShareModal(true)}
                    className="flex w-44 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white py-3 text-black"
                >
                    <Image src="/icons/Vector.svg" alt="share" width={20} height={20} />
                    {isDebit ? "View Receipt" : "Share Receipt"}
                </button>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-end"
                    onClick={() => setShowShareModal(false)}
                >
                    <div
                        className="bg-background w-full rounded-t-3xl p-6 animate-slide-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-3"></div>
                        <h3 className="text-lg font-semibold mb-3 text-center">Share options</h3>

                        <button
                            onClick={() => {
                                downloadImage();
                                setShowShareModal(false);
                            }}

                            className="w-full flex items-center gap-3 p-4 bg-card border border-border rounded-xl mb-3"
                        >
                            <Image src="/icons/pics.svg" alt="image" width={23} height={23} />
                            <span className="font-medium">Share as image</span>
                        </button>

                        <button
                            onClick={() => {
                                downloadPDF();
                                setShowShareModal(false);
                            }}

                            className="w-full flex items-center gap-3 p-4 bg-card border border-border rounded-xl"
                        >
                            <Image src="/icons/pdf.svg" alt="pdf" width={24} height={24} />
                            <span className="font-medium">Share as PDF</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}