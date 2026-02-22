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
        <div className="flex flex-col bg-white w-full h-dvh overflow-hidden">
            {/* Center logo */}
            <div className="flex-1 flex items-center justify-center">
                <div
                    className={`transition-transform duration-[2000ms] ease-out ${
                        animate ? "scale-100" : "scale-50"
                    }`}
                >
                    <Image
                        src="/icons/logo3.png"
                        alt="logo"
                        width={120}
                        height={120}
                        priority
                        className="w-[clamp(50px,15vw,120px)] h-[clamp(50px,15vw,120px)]"
                    />
                </div>
            </div>

            {/* Bottom branding */}
            <div className="flex flex-col items-center gap-1 pb-[clamp(16px,5vh,48px)]">
                <Image
                    src="/icons/monielogo.png"
                    alt="moniestack"
                    width={100}
                    height={40}
                    className="w-[clamp(60px,20vw,100px)] h-auto"
                />
                <p className="text-gray-400 text-[clamp(10px,2.5vw,14px)]">
                    Welcome to Moniestack
                </p>
            </div>
        </div>
    );
}