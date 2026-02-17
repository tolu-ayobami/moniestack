"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import RecentTransactionsTable from "@/components/tables/table";
import LayoutWithBottomNav from "@/components/LayoutwithBottomNav";
import { useTheme } from "next-themes";

type SavingsDetailsProps = {
  title: string;
  subtitle?: string;
  cardComponent: React.ReactNode;
  transactions: any[];
  type: string;
  routes?: {
    add: string;
    withdraw?: string;
    autosave?: string;
  };
  joinRoute?: string;
};

export default function SavingsDetailsPage({
  title,
  subtitle,
  cardComponent,
  transactions,
  type,
  routes,
  joinRoute = "/dashboard/savings/promotional-savings"
}: SavingsDetailsProps) {

  const router = useRouter();

  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const savingsType = title.toLowerCase();

  const canWithdraw = savingsType === "quick-save";

  return (
    <div className="">
      <HeaderWithBack title={title} subtitle={subtitle} />
      <LayoutWithBottomNav>

        <div className="px-4 pb-6">

          {cardComponent}

          {type === "savingsdetails" &&
            <>
              {routes?.autosave && (
                <Link href={routes?.autosave}>
                  <div
                    className="flex justify-between bg-card border border-border p-1 rounded-lg mt-2 px-3 cursor-pointer"
                  >
                    <div className="flex gap-3">
                      <Image src="/icons/ticket.svg" alt="ticket" width={15} height={15} />
                      <p>Enable Autosave</p>
                    </div>
                    <Image src="/icons/arrowright.svg" alt="ticket" width={15} height={15} />
                  </div>
                </Link>
              )}

              {routes &&
                (<div className="flex w-full gap-2 mt-8">
                  <Link href={routes?.add} className="w-1/2">
                    <button className="bg-card flex border border-border flex-col gap-2 justify-center rounded-lg p-2 w-full items-center">
                      <Image src="/icons/add-circle.svg" alt="add" width={20} height={20} />
                      <p className="text-foreground text-sm">Add</p>
                    </button>
                  </Link>

                  {routes?.withdraw && canWithdraw && (
                    <Link href={routes?.withdraw} className="w-1/2">
                      <button
                        className="w-full bg-gray-100 opacity-50 cursor-not-allowed rounded-lg p-2">
                        <Image src="/icons/arrow-down.svg" alt="withdraw" width={20} height={20} />
                        <p className="text-[#2A2D7C] text-sm">Withdraw</p>
                      </button>
                    </Link>
                  )}
                </div>
                )}
            </>}

          {type === "challenge" &&
            <>
              <div className="mt-6">
                <button
                  onClick={() => router.push(joinRoute)}
                  className={`w-full border border-border ${isDark ? 'bg-card' : 'bg-[#0D1227]'} ${isDark ? 'text-card-foreground' : 'text-white'} py-3 rounded-lg font-semibold`}
                >
                  Join
                </button>
              </div>
            </>
          }

          <div data-testid="recent-transactions" className="mt-4">
            <RecentTransactionsTable transactions={transactions} />
          </div>
        </div>
      </LayoutWithBottomNav>
    </div>
  );
}
