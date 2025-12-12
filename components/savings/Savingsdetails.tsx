"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import HeaderWithBack from "@/components/HeaderwithBack";
import RecentTransactionsTable from "@/components/tables/table";
import { useRouter } from "next/navigation";

type SavingsDetailsProps = {
  title: string;
  subtitle?: string;
  userId: string;
  cardComponent: React.ReactNode;
  transactions: any[];
  autosaveRoute?: string;
  addRoute: string;
  withdrawRoute: string;
};

export default function SavingsDetailsPage({
  title,
  subtitle,
  userId,
  cardComponent,
  transactions,
  autosaveRoute,
  addRoute,
  withdrawRoute,
}: SavingsDetailsProps) {
  const router = useRouter();

  return (
    <div className="px-4 pb-6 pt-8">

      <HeaderWithBack title={title} subtitle={subtitle} />
    
      {cardComponent}

      {autosaveRoute && (
        <div
          onClick={() => router.push(autosaveRoute)}
          className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-2 px-3 cursor-pointer"
        >
          <div className="flex gap-3">
            <Image src="/icons/ticket.svg" alt="ticket" width={15} height={15} />
            <p>Enable Autosave</p>
          </div>
          <Image src="/icons/arrowright.svg" alt="ticket" width={15} height={15} />
        </div>
      )}

   
      <div className="flex w-full gap-2 mt-8">
        <Link href={addRoute} className="w-1/2">
          <button className="bg-white flex flex-col gap-2 justify-center rounded-lg p-2 w-full items-center">
            <Image src="/icons/add-circle.svg" alt="add" width={20} height={20} />
            <p className="text-[#2A2D7C] text-sm">Add</p>
          </button>
        </Link>

        <Link href={withdrawRoute} className="w-1/2">
          <button className="bg-white flex flex-col gap-2 justify-center rounded-lg p-2 w-full items-center">
            <Image src="/icons/arrow-down.svg" alt="withdraw" width={20} height={20} />
            <p className="text-[#2A2D7C] text-sm">Withdraw</p>
          </button>
        </Link>
      </div>

     
      <div data-testid="recent-transactions">
        <RecentTransactionsTable transactions={transactions} />
      </div>
    </div>
  );
}
