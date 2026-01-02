"use client";
import React, { useState } from "react";
import LayoutWithSavings from "@/components/savings/LayoutSavings";
import BalanceCard from "@/components/savings/cards/SavingsBalancecard";
import SavingsTypeCard from "@/components/savings/cards/SavingsTypeCard";
import { savingdetails } from "@/utils/savingsdata";
import HeaderWithBack from "@/components/HeaderwithBack";

export default function MonieTargetPage() {
    const [showAmount, setShowAmount] = useState<Record<number, boolean>>({});

    const toggleShow = (id: number) => {
        setShowAmount((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className="">
            <HeaderWithBack
                title="Monie Target"
                subtitle="Lorem ipsum dolor acrt"
            />
            <LayoutWithSavings floatingButtonLink="/dashboard/savings/monie-target/create">

                <BalanceCard title="Monie Target Savings" amount={500000} loading={false} backgroundImage="/images/wave.png" />

                <div className="mt-10">
                    <p className="font-poppins font-semibold text-[#858CA0] mb-3">Saving Types</p>
                    {savingdetails.map((type) => (
                        <SavingsTypeCard
                            key={type.id}
                            id={type.id}
                            title={type.title}
                            bgColor={type.bgColor}
                            borderColor={type.borderColor}
                            rate={type.rate}
                            rateBg={type.rateBg}
                            amountSaved={type.amountSaved}
                            interestEarned={type.interestEarned}
                            showAmount={!!showAmount[type.id]}
                            toggleShow={toggleShow}
                            link={`/dashboard/savings/monie-target/${type.id}`}
                        />
                    ))}
                </div>

            </LayoutWithSavings>
        </div>
    );
}
