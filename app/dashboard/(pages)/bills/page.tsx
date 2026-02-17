"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import { billCategories } from "@/utils/bills";
import { searchableBills } from "@/components/bills/BillsSearch";

export default function BillsPage() {
  const router = useRouter();

  const [query, setQuery] = useState("");

  const filteredBills = searchableBills.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );


  return (
    <>
      <HeaderWithBack title="Bills" subtitle="Lorem ipsum dolor acrt" />

      <div className="h-screen  bg-moniestack-gradient px-4 pb-10 mt-6">

        <div className="flex items-center border border-border gap-2 mb-4  px-3 rounded-lg bg-card">
          <Image
            src="/icons/search.svg"
            alt="search"
            width={20}
            height={20}
          />
          <input
            type="text"
            placeholder="Search for anything"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg  bg-card text-sm outline-none"
          />
        </div>

        {query && (
          <div className="flex flex-wrap  gap-4 mt-4 mb-4">
            {filteredBills.map(item => (
              <button
                key={item.id}
                onClick={() =>
                  router.push(`/dashboard/bills/${item.category}/${item.id}`)
                }
                className="flex flex-col items-center justify-center bg-card w-24 h-24 rounded-xl shadow-sm"
              >
                <Image src={item.icon} alt={item.name} width={50} height={50} />
                <span className="text-xs mt-2">{item.name}</span>
              </button>
            ))}
          </div>
        )}

        <Section title="Data/Airtime">
          {billCategories.dataAirtime.map(item => (
            <BillCard
              key={item.id}
              label={item.name}
              icon={item.icon}
              onClick={() =>
                router.push(`/dashboard/bills/data&airtime/${item.id}`)
              }
            />
          ))}
        </Section>


        <Section title="TV">
          {billCategories.tv.map(item => (
            <BillCard
              key={item.id}
              label={item.name}
              icon={item.icon}
              onClick={() =>
                router.push(`/dashboard/bills/tv/${item.id}`)
              }
            />
          ))}
        </Section>


        <Section title="Electricity">
          {billCategories.electricity.map(item => (
            <BillCard
              key={item.id}
              label={item.name}
              icon={item.icon}
              onClick={() =>
                router.push(`/dashboard/bills/electricity/${item.id}`)
              }
            />
          ))}
        </Section>
      </div>
    </>
  );
}

function Section({ title, children }: any) {
  return (
    <>
      <h2 className="text-sm text-gray-500 mb-2">{title}</h2>
      <div className="flex gap-4 mb-6">{children}</div>
    </>
  );
}

function BillCard({ icon, label, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center bg-card w-24 h-24 rounded-xl shadow-sm"
    >
      <Image src={icon} alt={label} width={50} height={50} />
      <span className="text-xs mt-2">{label}</span>
    </button>
  );
}
