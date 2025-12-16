import React from 'react'
import Card from '@/components/wallet/cards/WalletCard'
import { transactions } from '@/utils/transaction';
import RecentTransactionsTable from '@/components/tables/table';
import Quicklinks from '@/components/Quicklinks';

const page = () => {
  return (
    <div className="p-4 pb-20 flex flex-col gap-4">
      <Card />
      <Quicklinks />
      <div data-testid="recent-transactions" className=''>
        <RecentTransactionsTable transactions={transactions} />
      </div>
    </div>
  )
}

export default page