"use client";

import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import { useQuery } from "@tanstack/react-query";


export default function Page() {

   {/* const quickSave = transactions.find((item) => item.type === "quick-save");

    if (!quickSave) return <p className="p-4">Quick Save not found</p>;*/}

    
    return (
        <SavingsDetailsPage
            title="Quick Save"
            subtitle="Instant savings"
            cardComponent={
                <SavingsCard
                    title="Quick Save"
                    balance={120000}
                    interest={5000}
                    percentage="12"
                    type="quick-save"
                />
            }
           transactions={transactions}
           type="savingsdetails"
            routes={{
                // Use "default" as placeholder ID for Quick Save
                add: `/dashboard/savings/quick-save/default/add`,
                withdraw: `/dashboard/savings/quick-save/default/withdraw`,
                autosave: `/dashboard/savings/quick-save/default/auto-save`,
            }}
        />
    );
}
