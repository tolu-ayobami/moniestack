"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";
import RecentTransactionsTable from "@/components/tables/table";

type ChallengeDetailsProps = {
  title: string;
  subtitle?: string;
  cardComponent?: React.ReactNode; 
  transactions?: any[]; 
  joinRoute: string; 
};

export default function ChallengeDetailsPage({
  title,
  subtitle,
  cardComponent,
  transactions = [],
  joinRoute,
}: ChallengeDetailsProps) {
  const router = useRouter();

  return (
    <LayoutWithBottomNav>

      <div className="px-4 pb-6 pt-4">

        <HeaderWithBack title={title} subtitle={subtitle} />

        {cardComponent && <div className="mt-4">{cardComponent}</div>}

        <div className="mt-6">
          <button
            onClick={() => router.push(joinRoute)}
            className="w-full bg-[#0D1227] text-white py-3 rounded-lg font-semibold"
          >
            Join
          </button>
        </div>

       <div data-testid="recent-transactions" className="mt-6">
        <RecentTransactionsTable transactions={transactions} />
      </div>
      </div>
    </LayoutWithBottomNav>
  );
}
