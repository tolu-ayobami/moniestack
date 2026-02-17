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
            <div className="flex flex-col flex-1 justify-between">

                <div className="flex-1 flex flex-col justify-center items-center text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -40 }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col items-center"
                        >
                            <Image src={item.noiseImage} alt="" width={80} height={80} />
                            <div className="h-4" />

                            <Image
                                src={item.mainImage}
                                alt=""
                                width={220}
                                height={220}
                            />

                            <div className="h-6" />

                            <h2 className="text-xl font-semibold text-[#0E2190]">
                                {item.titlePrefix}{" "}
                                <span>{item.titleHighlight}</span>
                            </h2>

                            <p className="mt-4 text-sm text-[#020F54] max-w-xs">
                                {item.description}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>


                <div className="flex justify-center gap-2 my-6">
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

                <div className="space-y-3 pb-4">
                    <div className="space-y-3 pb-4">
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
                        className="mx-auto pt-3"
                    />
                </div>
            </div>
        </OnboardingLayout>
    );
}
