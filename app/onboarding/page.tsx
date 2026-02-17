"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { onboardingItems } from "@/utils/onboarding";
import OnboardingLayout from "@/components/onboarding/onboardinglayout";
import { Button } from "@/components/onboarding/Primarybtn";

export default function OnboardingPage() {
    const router = useRouter();
    const [index, setIndex] = useState(0);
    const [loadingBtn, setLoadingBtn] = useState<"signup" | "login" | null>(null);


    const isLastPage = index === onboardingItems.length - 1;

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) =>
                prev === onboardingItems.length - 1 ? 0 : prev + 1
            );
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    const item = onboardingItems[index];

    return (
        <OnboardingLayout
            onBack={
                isLastPage ? () => setIndex((i) => Math.max(0, i - 1)) : undefined
            }
            onSkip={
                !isLastPage ? () => setIndex(onboardingItems.length - 1) : undefined
            }
        >
            <div className="flex flex-col flex-1 min-h-0">

                {/* Animated content area — uses relative/absolute so transitions don't shift the bottom section */}
                <div className="flex-1 relative min-h-0 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.45, ease: "easeInOut" }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                        >
                            <Image
                                src={item.noiseImage}
                                alt=""
                                width={80}
                                height={80}
                                className="object-contain"
                                style={{ width: 'clamp(4rem, 8vw, 5rem)', height: 'clamp(3rem, 8vw, 5rem)' }}
                            />
                            <div className="h-2 sm:h-3" />

                            <Image
                                src={item.mainImage}
                                alt=""
                                width={220}
                                height={220}
                                className="object-contain"
                                style={{ width: 'clamp(7rem, 35vw, 14rem)', height: 'clamp(7rem, 35vw, 14rem)' }}
                            />

                            <div className="h-3 sm:h-5" />

                            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-[#0E2190]">
                                {item.titlePrefix}{" "}
                                <span>{item.titleHighlight}</span>
                            </h2>

                            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[#020F54] max-w-xs">
                                {item.description}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Fixed bottom section — dots, buttons, logo — never shifts */}
                <div className="shrink-0">
                    <div className="flex justify-center gap-2 py-4 sm:py-6">
                        {onboardingItems.map((_, i) => (
                            <div
                                key={i}
                                className={`h-2 rounded-full transition-all duration-300 ${i === index
                                    ? "w-6 bg-[#0E2190]"
                                    : "w-2 bg-gray-300"
                                    }`}
                            />
                        ))}
                    </div>

                    <div className="space-y-3 pb-3 sm:pb-4">
                        <Button
                            variant="primary"
                            loading={loadingBtn === "signup"}
                            onClick={() => {
                                setLoadingBtn("signup");
                                setTimeout(() => {
                                    router.push("/signup");
                                }, 1000);
                            }}
                        >
                            Get Started
                        </Button>

                        <Button
                            variant="secondary"
                            loading={loadingBtn === "login"}
                            onClick={() => {
                                setLoadingBtn("login");
                                setTimeout(() => {
                                    router.push("/login");
                                }, 1000);
                            }}
                        >
                            Sign in
                        </Button>
                    </div>

                    <Image
                        src="/icons/monielogo.png"
                        alt=""
                        width={80}
                        height={40}
                        className="mx-auto pt-2 pb-3 w-16 sm:w-20 h-auto"
                    />
                </div>
            </div>
        </OnboardingLayout>
    );
}
