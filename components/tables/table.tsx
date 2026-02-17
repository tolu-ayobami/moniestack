"use client";
import React from "react";
import Image from "next/image";
import { TransactionType } from "@/interface/type";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Props {
    transactions: TransactionType[];
}

const RecentTransactionsTable = ({ transactions }: Props) => {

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
    const router = useRouter()

    return (
        <div data-testid="table" className="">

            <div className="pt-5 flex justify-between">
                <h2 className="font-poppins font-semibold text-foreground text-sm  mb-3">
                    Recent Transactions
                </h2>

                <Link href="/dashboard/wallet/transactions"><p className="text-foreground">See all</p></Link>
            </div>

            <div data-testid="mobile-transaction-section" className="bg-card flex flex-col md:hidden mb-6 gap-2">
                {transactions.map((tx) => (
                    <div
                        key={tx.id}
                        onClick={() => router.push(`/dashboard/wallet/transactions/${tx.id}`)}
                        data-testid="transaction-data"
                        className="flex items-center mb-1 border-b justify-between p-3 rounded-lg shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <div className="">
                                <Image src={tx.icon} alt={tx.type} width={30} height={30} />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-poppins text-sm text-card-foreground">{tx.type}</span>
                                <span className="text-xs text-card-foreground">
                                    {formatDateYMD(tx.createdAt)} - {tx.wallet}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <span className="font-medium text-xs font-poppins text-card-foreground">{tx.amount}</span>
                            <span className={`${tx.status === "success" ? "text-green-500" : "text-red-500"} text-[10px]`}>{tx.status}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop: table layout */}
            <div data-testid="desltop-transaction-section" className="hidden md:block">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b">
                            <th className="px-4 py-2">Type</th>
                            <th className="px-4 py-2">Date & Time</th>
                            <th className="px-4 py-2">Amount</th>
                            <th className="px-4 py-2">Wallet</th>
                            <th className="px-4 py-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="border-b hover:bg-gray-50">
                                <td className="px-4 py-2">{tx.type}</td>
                                <td className="px-4 py-2">{formatDateYMD(tx.createdAt)}</td>
                                <td className="px-4 py-2">{tx.amount}</td>
                                <td className="px-4 py-2">{tx.wallet}</td>
                                <td><span className={`${tx.status === "success" ? "text-green-500" : "text-red-500"} text-[10px]`}>{tx.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentTransactionsTable;
