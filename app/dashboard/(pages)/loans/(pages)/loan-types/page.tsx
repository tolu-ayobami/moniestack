"use client"
import React from 'react'
import Link from 'next/link'
import { useRouter } from "next/navigation";
import { loans } from '@/utils/loandata';
import HeaderWithBack from '@/components/HeaderwithBack';
import LoanList from '@/components/loans/LoanList';

const Page = () => {

    const router = useRouter()


    return (
        <div className=''>

            <HeaderWithBack
                title="Loan Types"
                subtitle="Select loan types"
            />

            <div className='px-4 pb-6 '>
                <div data-testid="loans-section" className="mt-6 flex flex-col gap-4">
                    {loans.map((loan, index) => (
                        <Link key={index} href="/dashboard/loans/personal-info">
                            <LoanList {...loan} />
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Page