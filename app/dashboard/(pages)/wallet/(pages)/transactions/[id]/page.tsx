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
        const copyButtons = receiptRef.current.querySelectorAll('.copy-button');
        copyButtons.forEach((btn) => (btn as HTMLElement).style.display = 'none');
        const canvas = await html2canvas(receiptRef.current, { scale: 2, backgroundColor: "#ffffff" });
        copyButtons.forEach((btn) => (btn as HTMLElement).style.display = 'block');
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `receipt-${id}.png`;
        link.click();
    };

    const downloadPDF = async () => {
        if (!receiptRef.current) return;
        const copyButtons = receiptRef.current.querySelectorAll('.copy-button');
        copyButtons.forEach((btn) => (btn as HTMLElement).style.display = 'none');
        const canvas = await html2canvas(receiptRef.current, { scale: 2, backgroundColor: "#ffffff" });
        copyButtons.forEach((btn) => (btn as HTMLElement).style.display = 'block');
        const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [canvas.width, canvas.height] });
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, canvas.width, canvas.height);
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
        const hours12 = String((hours % 12) || 12).padStart(2, '0');
        return `${y}-${m}-${day} ${hours12}:${minutes}:${seconds}`;
    };

    const handleTransferAgain = () => {
        if (!data) return;
        sessionStorage.setItem('transferData', JSON.stringify({
            accountNumber: '4523412934',
            bankName: 'GTBank',
            accountName: 'Tolulope Afolayan',
            amount: data.amount,
            remark: 'Gift',
        }));
        router.push('/dashboard/wallet/transfertobank');
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    // Reusable row component
    const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
        <div className="border-b border-border py-3">
            <p className="text-xs text-muted-foreground mb-1">{label}</p>
            {children}
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <HeaderWithBack title="Receipt" subtitle="" />

            {/* Scrollable receipt area */}
            <div className="flex-1 overflow-y-auto pb-28">
                <div className="w-full max-w-lg mx-auto px-4 py-4">
                    <div ref={receiptRef} className="bg-card rounded-2xl p-5 space-y-1">

                        {/* Amount + Type Header */}
                        <div className="border-b border-border pb-4 mb-2">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-md mb-3 ${isDebit ? 'bg-orange-50 dark:bg-orange-900/20' : 'bg-green-50 dark:bg-green-900/20'
                                }`}>
                                <Image
                                    src={isDebit ? "/icons/up.svg" : "/icons/down.svg"}
                                    alt="arrow"
                                    width={10}
                                    height={10}
                                />
                                <span className="text-primary-text text-sm font-medium">
                                    {isDebit ? "DEBIT" : "CREDIT"}
                                </span>
                            </div>
                            <p className="font-bold text-foreground text-xl">₦{data?.amount}</p>
                        </div>

                        {/* Recipient / Sender */}
                        <Row label={isDebit ? "Recipient Details" : "Sender"}>
                            <p className="font-semibold text-foreground text-sm">{data?.accountName}</p>
                        </Row>

                        {/* Balance before & after (DEBIT only) */}
                        {isDebit && (
                            <div className="border-b border-border py-1">
                                <p className="text-xs text-muted-foreground mb-1">Balance</p>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 bg-card rounded-lg py-2">
                                        <p className="text-xs text-muted-foreground">Before</p>
                                        <p className="font-semibold text-foreground text-sm">₦86,000</p>
                                    </div>
                                    <div className="w-px h-8 bg-border" />
                                    <div className="flex-1 bg-card rounded-lg  py-2">
                                        <p className="text-xs text-muted-foreground">After</p>
                                        <p className="font-semibold text-foreground text-sm">₦27,750</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Recipient Bank (CREDIT only) */}
                        {!isDebit && (
                            <Row label="Recipient Bank">
                                <p className="font-semibold text-foreground text-sm">{data?.bankName}</p>
                            </Row>
                        )}

                        {/* Remark */}
                        <Row label="Remark">
                            <p className="font-semibold text-foreground text-sm">Gift</p>
                        </Row>

                        {/* Recipient Bank + Account (DEBIT only) */}
                        {isDebit && (
                            <div className="border-b border-border py-3">
                                <p className="text-xs text-muted-foreground mb-1">Recipient Bank</p>
                                <div className="flex justify-between items-center gap-2">
                                    <p className="font-semibold text-foreground text-sm">{data?.bankName}</p>
                                    <div className="flex items-center gap-2">
                                        <div className="text-right">
                                            <p className="text-xs text-muted-foreground">Account Number</p>
                                            <p className="text-sm font-medium text-foreground">4523412934</p>
                                        </div>
                                        <button onClick={() => copyToClipboard('4523412934')} className="copy-button p-1">
                                            <Image src="/icons/Copy1.svg" alt="copy" width={18} height={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Transaction Type (CREDIT) */}
                        {!isDebit && (
                            <Row label="Transaction Type">
                                <p className="font-semibold text-foreground text-sm">Transfer</p>
                            </Row>
                        )}

                        {/* Status (DEBIT only) */}
                        {isDebit && (
                            <Row label="Status">
                                <p className={`font-semibold text-sm capitalize ${data?.status === "success" ? "text-green-500" : "text-red-500"
                                    }`}>
                                    {data?.status}
                                </p>
                            </Row>
                        )}

                        {/* Date */}
                        <Row label="Date">
                            <p className="font-semibold text-foreground text-sm">{formatDateYMD(data?.createdAt)}</p>
                        </Row>

                        {/* Transaction Type (DEBIT) */}
                        {isDebit && (
                            <Row label="Transaction Type">
                                <p className="font-semibold text-foreground text-sm">Deposit</p>
                            </Row>
                        )}

                        {/* Transaction Reference (CREDIT only) */}
                        {!isDebit && (
                            <div className="border-b border-border py-3">
                                <p className="text-xs text-muted-foreground mb-1">Transaction Reference</p>
                                <div className="flex justify-between items-center gap-2">
                                    <p className="font-semibold text-foreground text-sm truncate">279723627955692323</p>
                                    <button onClick={() => copyToClipboard('279723627955692323')} className="copy-button shrink-0 p-1">
                                        <Image src="/icons/Copy1.svg" alt="copy" width={18} height={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Buttons */}
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
                <div className="w-full max-w-lg mx-auto flex items-center gap-3">
                    <button
                        onClick={handleTransferAgain}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#07187A] py-3.5 text-white text-sm font-semibold active:scale-[0.98] transition-transform"
                    >
                        <Image src="/icons/Send.svg" alt="transfer" width={18} height={18} />
                        {isDebit ? "Transfer Again" : "Transfer Back"}
                    </button>

                    <button
                        onClick={() => setShowShareModal(true)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card py-3.5 text-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
                    >
                        <Image src="/icons/Vector.svg" alt="share" width={18} height={18} />
                        {isDebit ? "View Receipt" : "Share Receipt"}
                    </button>
                </div>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center"
                    onClick={() => setShowShareModal(false)}
                >
                    <div
                        className="bg-background w-full max-w-lg rounded-t-3xl p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-10 h-1 bg-border rounded-full mx-auto mb-4" />
                        <h3 className="text-base font-semibold mb-4 text-center text-foreground">Share options</h3>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => { downloadImage(); setShowShareModal(false); }}
                                className="w-full flex items-center gap-3 p-4 bg-card border border-border rounded-xl active:scale-[0.98] transition-transform"
                            >
                                <Image src="/icons/pics.svg" alt="image" width={23} height={23} />
                                <span className="font-medium text-foreground text-sm">Share as image</span>
                            </button>

                            <button
                                onClick={() => { downloadPDF(); setShowShareModal(false); }}
                                className="w-full flex items-center gap-3 p-4 bg-card border border-border rounded-xl active:scale-[0.98] transition-transform"
                            >
                                <Image src="/icons/pdf.svg" alt="pdf" width={24} height={24} />
                                <span className="font-medium text-foreground text-sm">Share as PDF</span>
                            </button>
                        </div>

                        <div className="h-6" />
                    </div>
                </div>
            )}
        </div>
    );
}