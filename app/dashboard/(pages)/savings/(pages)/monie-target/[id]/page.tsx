"use client";

import { useParams } from "next/navigation";
import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";
export default function MonieLockDetails() {
    const { id } = useParams();

    const saving = transactions.find((item) => item.id.toString() === id);

    if (!saving) return <p className="p-4">Saving not found</p>;

    return (
        <LayoutWithBottomNav>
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
                add: "/dashboard/savings/addmonie-lock",
                withdraw: "/dashboard/savings/quick-save/withdraw",
                autosave: "/dashboard/savings/auto-save",
            }}
        />
        </LayoutWithBottomNav>
    );
}
