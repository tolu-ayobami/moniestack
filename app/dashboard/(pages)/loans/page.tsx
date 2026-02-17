
"use client"
import React from 'react'
import { transactions } from '@/utils/transaction';
import Quicklinks from '@/components/Quicklinks';
import Card from '@/components/loans/cards/Loancard';
import RecentTransactionsTable from '@/components/tables/table';
import Image from 'next/image';
import { useRouter } from 'next/navigation';



const loans = [
    { label: 'Federal Govt Workers Loan', icon: "/icons/fg-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'State Govt Workers Loan', icon: "/icons/state-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'NYSC Members Loan', icon: "/icons/nysc-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'Self Employed (Fast Cash)', icon: "/icons/fast-cash.svg", link: "/dashboard/loans/personal-info" },
]


const Page = () => {

    const router = useRouter()

    return (
        <div className="flex flex-col gap-4 px-3 pb-20">
            <Card />

            <section className="mt-4 ">
                <div className="flex gap-3 overflow-x-auto  scrollbar-hide">
                    {loans.map((item, i) => (
                        <div
                            key={i}
                            onClick={() => router.push(item.link)}
                            className="w-[100px] bg-card text-foreground p-2 rounded-xl flex flex-col items-center shadow-sm border border-border flex-shrink-0"
                        >
                            <Image
                                src={item.icon}
                                alt={item.label}
                                width={40}
                                height={40}
                                className="p-1 rounded-lg mb-2"
                            />
                            <span className="text-[10px] flex flex-wrap font-medium text-center">
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <div data-testid="recent-transactions" className=''>
                <RecentTransactionsTable transactions={transactions} />
            </div>

        </div >
    )
}

export default Page