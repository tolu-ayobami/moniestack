"use client";

import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

type Props = {
    children: ReactNode;
    title?: string;
    onBack?: () => void;
    onSkip?: () => void;
};

export default function OnboardingLayout({
    children,
    title,
    onBack,
    onSkip,
}: Props) {
    return (
        <div className="h-dvh flex flex-col bg-[#F6F7F9] overflow-hidden">

            <header className="h-14 shrink-0 flex items-center justify-between px-4">
                {onBack ? (
                    <button onClick={onBack}>
                        <ArrowLeft className="text-[#0E2190]" />
                    </button>
                ) : (
                    <div />
                )}

                {title && <h1 className="font-semibold">{title}</h1>}

                {onSkip ? (
                    <button onClick={onSkip} className="text-[#0E2190] font-medium">
                        Skip
                    </button>
                ) : (
                    <div />
                )}
            </header>


            <main className="flex-1 flex flex-col px-4 py-4 sm:py-6 max-w-3xl mx-auto w-full min-h-0 overflow-hidden">
                {children}
            </main>
        </div>
    );
}
