"use client";

import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import SavingsCard from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";


export default function Page() {
    return (
          <LayoutWithBottomNav>
        <SavingsDetailsPage
            title="Quick Save"
            subtitle="Instant savings"
            cardComponent={
                <SavingsCard
                    title="Quick Save"
                    balance={120000}
                    interest={5000}
                    percentage="12"
                />
            }
            transactions={transactions}
            routes={{
                add: "/dashboard/savings/addquick-save",
                withdraw: "/dashboard/savings/quick-save/withdraw",
                autosave: "/dashboard/savings/auto-save",
            }}
        />
        </LayoutWithBottomNav>
    );
}
