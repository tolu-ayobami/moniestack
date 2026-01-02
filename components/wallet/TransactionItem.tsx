import React from 'react'
import Image from 'next/image';
import { transactions } from '@/utils/transaction';
import { TransactionType } from '@/interface/type';
import { useRouter } from 'next/navigation';

interface prop {
    transaction: TransactionType
}
const TransactionItem = ({ transaction }: prop) => {

    const router = useRouter()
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

    return (
        <div>
            <div data-testid="mobile-transaction-section" className="bg-white flex flex-col md:hidden mb-6 gap-2">
                <div
                    onClick={() => router.push(`/dashboard/wallet/transactions/${transaction.id}`)}
                    data-testid="transaction-data"
                    className="flex items-center justify-between p-3 rounded-lg shadow-sm"
                >
                    <div className="flex items-center gap-3">
                        <div className="">
                            <Image src={transaction.icon} alt={transaction.type} width={30} height={30} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-poppins text-sm">{transaction.type}</span>
                            <span className="text-xs text-gray-500">
                                {formatDateYMD(transaction.createdAt)} - {transaction.wallet}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <span className="font-medium font-poppins">{transaction.amount}</span>
                        <span className={`${transaction.status === "success" ? "text-green-500" : "text-red-500"} text-[10px]`}>{transaction.status}</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default TransactionItem