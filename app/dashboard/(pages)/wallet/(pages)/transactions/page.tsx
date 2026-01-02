"use client";

import { transactions } from "@/utils/transaction";
import { useState } from "react";
import TransactionFilterModal from "@/components/wallet/modals/TransactionDateModal";
import TransactionItem from "@/components/wallet/TransactionItem";
import { groupTransactions } from "@/components/wallet/GroupTransaction";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";

export default function TransactionHistoryPage() {
  const [showFilter, setShowFilter] = useState(false);
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

 
  const filteredTransactions = transactions.filter(tx => {
    if (!startDate || !endDate) return true;

    const txDate = new Date(tx.createdAt);
    return txDate >= startDate && txDate <= endDate;
  });


  const grouped = groupTransactions(filteredTransactions);

  return (
    <div>
      <HeaderWithBack
        title="Transaction History"
        subtitle="Lorem ipsum dolor acrt"
      />

      <div className="min-h-screen bg-gray-50 p-4">
        
        <button
          onClick={() => setShowFilter(true)}
          className="border flex mt-3 gap-2 rounded-md px-3 py-2 text-sm"
        >
          <Image src="/icons/filter.svg" alt="filter" width={20} height={20} />
          Filter
        </button>

        
        {grouped.today.length > 0 && (
          <>
            <h3 className="text-sm font-medium text-gray-500 mt-6">Today</h3>
            {grouped.today.map(tx => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </>
        )}

       
        {grouped.yesterday.length > 0 && (
          <>
            <h3 className="text-sm font-medium text-gray-500 mt-6">
              Yesterday
            </h3>
            {grouped.yesterday.map(tx => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </>
        )}

        
        {grouped.earlier.length > 0 && (
          <>
            <h3 className="text-sm font-medium text-gray-500 mt-6">
              Earlier
            </h3>
            {grouped.earlier.map(tx => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </>
        )}
      </div>

    
      {showFilter && (
        <TransactionFilterModal
          onClose={() => setShowFilter(false)}
          onApply={(start, end) => {
            setStartDate(start);
            setEndDate(end);
          }}
        />
      )}
    </div>
  );
}
