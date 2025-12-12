"use client";

import BottomNav from "../../components/Bottomnav";
import Sidebar from "../../components/Sidebar";
import DashboardHeader from "../../components/Header";
import HeaderWithBack from "@/components/HeaderwithBack";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // ROUTES THAT USE THE GENERAL HEADER + BOTTOM NAV
    const generalHeaderRoutes = [
        "/dashboard",
        "/dashboard/wallet",
        "/dashboard/savings",
        "/dashboard/more",
        "/dashboard/bills",
    ];

    // ROUTES THAT MUST SHOW A **BACK HEADER + BOTTOM NAV**
    const backHeaderRoutes = [
        "/dashboard/savings/monie-lock",
        "/dashboard/savings/monie-target",
    ];


    const bottomNavOnlyRoutes = [
        "/dashboard/savings/monielock-details",
        "/dashboard/savings/quick-save",
    ];

    const showBottomNavOnly = bottomNavOnlyRoutes.includes(pathname);
    const showGeneralHeader = generalHeaderRoutes.includes(pathname);
    const showBackHeader = backHeaderRoutes.includes(pathname);

    return (
        <div className="h-screen flex bg-moniestack-gradient">

            <div className="hidden md:block w-64 border-r bg-white">
                <Sidebar />
            </div>

            <div className="flex-1 flex flex-col overflow-hidden w-full">

                {showGeneralHeader && (
                    <div className="md:hidden">
                        <DashboardHeader />
                    </div>
                )}

                {/* BACK HEADER (Monie-Lock & Monie-Target) */}
                {showBackHeader && (
                    <HeaderWithBack
                        title={pathname.includes("monie-lock") ? "Monie Lock" : "Monie Target"}
                        subtitle="Secure your savings"
                    />
                )}


                <main className="flex-1 overflow-y-auto md:pb-4">
                    {children}
                </main>


                {(showGeneralHeader || showBackHeader || showBottomNavOnly) && (
                    <div className="md:hidden">
                        <BottomNav />
                    </div>
                )}

            </div>
        </div>
    );
}
