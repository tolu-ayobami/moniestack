"use client";

import { useParams } from "next/navigation";
import ChallengeDetailsPage from "@/components/savings/ChallengeDetails";
import ChallengeCard from "@/components/savings/cards/ChallengeCard";
import { transactions } from "@/utils/transaction";

export default function MonieLockDetails() {
    const { id } = useParams();

    const saving = transactions.find((item) => item.id.toString() === id);

    if (!saving) return <p className="p-4">Saving not found</p>;

    return (
        <ChallengeDetailsPage
            title="Savings Challenge"
            subtitle="Lorem ipsum dolor acrt"
            cardComponent={
                <ChallengeCard
                    title="80million challenge"
                    totalSavings={53895000}
                    mySavings={350000}
                    percentage="#500,000 each"


                />
            }
            transactions={transactions}

            joinRoute="/dashboard/savings/promotional-savings"
        />
    );
}
