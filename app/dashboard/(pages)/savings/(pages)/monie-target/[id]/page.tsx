"use client";
import { use } from "react";
import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import { savingdetails } from "@/utils/savingsdata";


export default function MonieLockDetails({ params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);

    const saving = savingdetails.find((item) => item.id.toString() === id);

    if (!saving) return <p className="p-4">Saving not found</p>;

    const type = saving.title


    return (
        <SavingsDetailsPage
            title="Monie Target"
            subtitle="Instant savings"
            cardComponent={
                <SavingsCard
                    title={type}
                    balance={120000}
                    interest={5000}
                    percentage="12"
                    type="quick-save"
                />
            }
            transactions={transactions}
            type="savingsdetails"
             routes={{
                add: `/dashboard/savings/monie-target/${id}/add`,
                withdraw: `/dashboard/savings/monie-target/${id}/withdraw`,
                autosave: `/dashboard/savings/monie-target/${id}/auto-save`,
            }}
        />
    );
}
