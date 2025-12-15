"use client";

import { useParams } from "next/navigation";
import { use } from "react";
import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function MonieLockDetails({params}: PageProps) {
    const { id } = useParams();

    const saving = transactions.find((item) => item.id.toString() === id);

    if (!saving) return <p className="p-4">Saving not found</p>;

    
  const type = saving.type || "monie-target";

    return (
        <SavingsDetailsPage
            title="Monie Target"
            subtitle="Instant savings"
            cardComponent={
                <SavingsCard
                    title="Grinder"
                    balance={120000}
                    interest={5000}
                    percentage="12"
                />
            }
            transactions={transactions}
             routes={{
                add: `/dashboard/savings/monie-target/${id}/add`,
                withdraw: `/dashboard/savings/monie-target/${id}/withdraw`,
                autosave: `/dashboard/savings/monie-target/${id}/auto-save`,
            }}
        />
    );
}
