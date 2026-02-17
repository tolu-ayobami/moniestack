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
        <div className="flex flex-col h-screen bg-white">
            <div className="flex-1 flex items-center justify-center">
                <div
                    className={`transition-transform duration-[2000ms] ease-out ${animate ? "scale-100" : "scale-50"
                        }`}
                >
                    <Image
                        src="/icons/logo3.png"
                        alt="logo"
                        width={100}
                        height={100}
                        priority
                    />
                </div>
            </div>


            <div className="pb-12 text-center">
                <Image
                    src="/icons/monielogo.png"
                    alt="moniestack"
                    width={100}
                    height={40}
                    className="mx-auto"
                />

                <p className="text-gray-400 text-sm mt-2">
                    Welcome to Moniestack
                </p>
            </div>
        </div>
    );
}
