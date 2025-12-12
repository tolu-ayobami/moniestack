"use client";

import SavingsDetailsPage from "@/components/savings/Savingsdetails";
import Card from "@/components/savings/cards/Quicksavecard";
import { transactions } from "@/utils/transaction";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";


export default function Page() {
  return (
    <LayoutWithBottomNav>
    <SavingsDetailsPage
      title="Quick Save"
      subtitle="Lorem ipsum dolor acrt"
      userId="12345"
      cardComponent={<Card userId="12345" />}
      transactions={transactions}
      autosaveRoute="/dashboard/savings/auto-save"
      addRoute="/dashboard/savings/addquick-save"
      withdrawRoute="/dashboard/savings/withdraw"
    />
    </LayoutWithBottomNav>
  );
}
