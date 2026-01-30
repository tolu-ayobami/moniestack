"use client";
import React from 'react'
import Card from '@/components/wallet/cards/WalletCard'
import { transactions } from '@/utils/transaction';
import RecentTransactionsTable from '@/components/tables/table';
import Quicklinks from '@/components/Quicklinks';
import { useRouter } from "next/navigation";

const page = () => {

  const router = useRouter();
  return (
    <div className="flex flex-col gap-4 px-3 pb-20">
      <Card />
      <Quicklinks />
      <div data-testid="recent-transactions" className=''>
        <RecentTransactionsTable transactions={transactions} />
      </div>
    </div>
  )
}

export default page