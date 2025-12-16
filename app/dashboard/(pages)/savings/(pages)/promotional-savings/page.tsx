import React from 'react'
import SavingsDetailsPage from '@/components/savings/Savingsdetails'
import { transactions } from '@/utils/transaction'
import SavingsCard from '@/components/savings/cards/Quicksavecard'

const Page = () => {
    return (
        <div>
            <SavingsDetailsPage
                title="Promotional Savings"
                subtitle="Instant savings"
                cardComponent={
                    <SavingsCard
                        title="80million challenge"
                        balance={53895000}
                        interest={350000}
                        percentage="#500,000 each"
                        type='challenge'
                    />
                }
                transactions={transactions}
                type='savingsdetails'
                routes={{
                    add: `/dashboard/savings/promotional-savings/default/add`,
                }}
            />

        </div>
    )
}

export default Page