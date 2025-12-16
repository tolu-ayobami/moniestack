"use client";

import { use } from "react";
import { transactions } from "@/utils/transaction";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import SavingsDetailsPage from "@/components/savings/Savingsdetails";

export default function ChallengeDetails({params
}: {
  params: Promise<{ id: string }>;
}) {
    const { id } = use(params);

    const saving = transactions.find((item) => item.id.toString() === id);

    if (!saving) return <p className="p-4">Saving not found</p>;

    return (
        <SavingsDetailsPage
            title="Savings Challenge"
            subtitle="Lorem ipsum dolor acrt"
            cardComponent={
                <SavingsCard
                    title="80million challenge"
                    balance={53895000}
                    interest={350000}
                    percentage="#500,000 each"
                    type="challenge"
                />
            }
            transactions={transactions}
            type="challenge"
            joinRoute="/dashboard/savings/promotional-savings"
        />
    );
}
