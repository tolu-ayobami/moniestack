"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SplashPage() {
    const router = useRouter();
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);

        const timer = setTimeout(() => {
            router.replace("/onboarding");
        }, 2000);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="flex flex-col min-h-[100dvh] h-screen bg-white overflow-hidden">
            {/* Center logo area - takes remaining space */}
            <div className="flex-1 flex items-center justify-center px-4">
                <div
                    className={`transition-transform duration-[2000ms] ease-out ${animate ? "scale-100" : "scale-50"
                        }`}
                >
                    <Image
                        src="/icons/logo3.png"
                        alt="logo"
                        width={120}
                        height={120}
                        priority
                        className="w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] md:w-[100px] md:h-[100px] lg:w-[120px] lg:h-[120px]"
                    />
                </div>
            </div>

            {/* Bottom branding */}
            <div className="pb-6 sm:pb-8 md:pb-12 text-center flex-shrink-0">
                <Image
                    src="/icons/monielogo.png"
                    alt="moniestack"
                    width={100}
                    height={40}
                    className="mx-auto w-[80px] sm:w-[100px] h-auto"
                />

                <p className="text-gray-400 text-xs sm:text-sm mt-1.5 sm:mt-2">
                    Welcome to Moniestack
                </p>
            </div>
        </div>
    );
}
