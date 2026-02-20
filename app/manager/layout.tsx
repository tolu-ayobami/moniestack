"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
//import { useAuthStore } from "@/store/auth";

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    {/* const { user } = useAuthStore();

    useEffect(() => {
        if (!user) {
            router.replace("/login");
        } else if (user.role !== "manager") {
            router.replace("/dashboard"); 
        }
    }, [user]);

    if (!user || user.role !== "manager") return null;*/}

    return <>{children}</>;
}