"use client";

import BottomNav from "../../components/Bottomnav";
import Sidebar from "../../components/Sidebar";
import DashboardHeader from "../../components/Header";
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
    const router = useRouter();

    const [combinedFeatures, setCombinedFeatures] = useState({
        loans: FeatureFlags.loans,
        savings: FeatureFlags.savings,
        investments: FeatureFlags.investments,
    });

    useEffect(() => {
        async function fetchFeatures() {
            const res = featuresFromBackend;
            // const res = await fetch("/api/me");
            // const userData = await res.json();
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

    // FIX: Check features dynamically, don't filter at definition time
    const shouldShowBottomNav = () => {
        // General header routes that need bottom nav
        const generalRoutes = [
            "/dashboard",
            "/dashboard/wallet",
        ];

        if (generalRoutes.includes(pathname)) return true;

        // Check loans route ONLY if loans is enabled
        if (pathname === "/dashboard/loans" && combinedFeatures.loans) return true;

        // Check savings route ONLY if savings is enabled
        if (pathname === "/dashboard/savings" && combinedFeatures.savings) return true;
        if (pathname === "/dashboard/savings/monie-lock" && combinedFeatures.savings) return true;
        if (pathname === "/dashboard/savings/monie-target" && combinedFeatures.savings) return true;

        // Back header routes that also need bottom nav
        const backHeaderRoutes = [
            "/dashboard/bills",
            "/dashboard/more",
            "/dashboard/input-pin",
        ];

        if (backHeaderRoutes.includes(pathname)) return true;

        // Savings sub-routes
        // if (pathname.startsWith("/dashboard/savings/") && combinedFeatures.savings) return true;


        return false;
    };

    const shouldShowGeneralHeader = () => {
        const generalRoutes = [
            "/dashboard",
            "/dashboard/wallet",
        ];

        if (generalRoutes.includes(pathname)) return true;
        if (pathname === "/dashboard/loans" && combinedFeatures.loans) return true;
        if (pathname === "/dashboard/savings" && combinedFeatures.savings) return true;

        return false;
    };

    const showGeneralHeader = shouldShowGeneralHeader();
    const showBottomNav = shouldShowBottomNav();

    return (
        <FeatureProvider features={combinedFeatures}>
            <div className="h-dvh flex bg-moniestack-gradient">
                <div className="hidden md:block w-64 border-r bg-white">
                    <Sidebar />
                </div>

                <div className="flex-1 flex flex-col overflow-hidden w-full">
                    {showGeneralHeader && (
                        <div className="md:hidden">
                            <DashboardHeader />
                        </div>
                    )}

                    <main className="flex-1 overflow-y-auto md:pb-4">
                        {children}
                    </main>

                    {showBottomNav && (
                        <div className="md:hidden">
                            <BottomNav />
                        </div>
                    )}
                </div>
            </div>
        </FeatureProvider>
    );
}