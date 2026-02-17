"use client";

import BottomNav from "../../components/Bottomnav";
import Sidebar from "../../components/Sidebar";
import DashboardHeader from "../../components/Header";
//import HeaderWithBack from "@/components/HeaderwithBack";
import { usePathname, useRouter } from "next/navigation";
import { FeatureProvider } from "@/context/featureContext";
import { FeatureFlags } from "@/utils/featureFlags";
import { useEffect, useState } from "react";



const featuresFromBackend = {
    loans: true,
    savings: true,
    investments: false,
};


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter()

    const [combinedFeatures, setCombinedFeatures] = useState({
        loans: FeatureFlags.loans,
        savings: FeatureFlags.savings,
        investments: FeatureFlags.investments,
    });

    useEffect(() => {
        async function fetchFeatures() {
            const res = featuresFromBackend;
            // const res = await fetch("/api/me");
            //const userData = await res.json();
            setCombinedFeatures({
                loans: FeatureFlags.loans && featuresFromBackend.loans,
                savings: FeatureFlags.savings && featuresFromBackend.savings,
                investments: FeatureFlags.investments && featuresFromBackend.investments,
            });
        }
        fetchFeatures();
    }, []);

    useEffect(() => {

        if (pathname.startsWith("/dashboard/savings") && !combinedFeatures.savings) {
            router.replace("/dashboard");
        }


        if (pathname.startsWith("/dashboard/loans") && !combinedFeatures.loans) {
            router.replace("/dashboard");
        }


        if (pathname.startsWith("/dashboard/investments") && !combinedFeatures.investments) {
            router.replace("/dashboard");
        }
    }, [pathname, combinedFeatures, router]);



    // ROUTES THAT USE THE GENERAL HEADER + BOTTOM NAV
    const generalHeaderRoutes = [
        "/dashboard",
        "/dashboard/wallet",
        combinedFeatures.loans && "/dashboard/loans",
        combinedFeatures.savings && "/dashboard/savings",
    ].filter(Boolean);

    // ROUTES THAT MUST SHOW A  BOTTOM NAV**
    const backHeaderRoutes = [
        combinedFeatures.savings && "/dashboard/savings/monie-lock",
        combinedFeatures.savings && "/dashboard/savings/monie-target",
        "/dashboard/bills",
        "/dashboard/more",
        "/dashboard/input-pin",
        {/* "/dashboard/kyc",
        "/dashboard/kyc/bvn",
        "/dashboard/kyc/nin",
        "/dashboard/kyc/verification",
        "/dashboard/kyc/address",*/}
    ].filter(Boolean);

    const showGeneralHeader = generalHeaderRoutes.includes(pathname);
    const showBackHeader = backHeaderRoutes.includes(pathname);

    return (
        <FeatureProvider features={combinedFeatures}>
            <div className="h-screen flex bg-moniestack-gradient">

                <div className="hidden md:block w-64  border-r bg-white">
                    <Sidebar />
                </div>

                <div className="flex-1 flex flex-col overflow-hidden w-full">

                    {showGeneralHeader && (
                        <div className="md:hidden">
                            <DashboardHeader />
                        </div>
                    )}

                    {/* BACK HEADER  
                {showBackHeader && (
                    <HeaderWithBack
                        title={pathname.includes("monie-lock") ? "Monie Lock" : "Monie Target"}
                        subtitle="Secure your savings"
                    />
                )}*/}


                    <main className="flex-1 overflow-y-auto md:pb-4">
                        {children}
                    </main>


                    {(showGeneralHeader || showBackHeader) && (
                        <div className="md:hidden">
                            <BottomNav />
                        </div>
                    )}

                </div>
            </div>
        </FeatureProvider>
    );
}
