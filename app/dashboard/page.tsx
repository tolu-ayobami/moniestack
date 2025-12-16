import React from 'react'
import Card from '../../components/loans/cards/Loancard';
import RecentTransactionsTable from "../../components/tables/table";
import { transactions } from '@/utils/transaction';
import Quicklinks from '@/components/Quicklinks';


const Page = () => {


    return (
        <div className="flex flex-col gap-4 px-3 pb-20">
            <Card />

            <Quicklinks />

            <div data-testid="recent-transactions" className=''>
                <RecentTransactionsTable transactions={transactions} />
            </div>

        </div >
    )
}

export default Page