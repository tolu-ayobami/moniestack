"use client";
import React from "react";
import Link from "next/link";
import { IoHome, IoApps } from "react-icons/io5";
import { CardPos } from "iconsax-reactjs";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useFeatures } from "@/context/featureContext";

type NavItem = {
  name: string;
  href: string;
  type: "icon" | "image" | "iconsax";
  icon?: any;
  iconName?: string;
  iconAlt?: string;
};

export default function BottomNav() {

  const { loans, savings, investments } = useFeatures();

  const pathname = usePathname();

  const navItems: NavItem[] = [
    { name: "home", href: "/dashboard", type: "icon", icon: IoHome },
    loans && { name: "loans", href: "/dashboard/loans", type: "image", iconName: "/icons/loan.svg", iconAlt: "Loans" },
    //{ name: "bills", href: "/dashboard/bills", type: "image", iconName: "/icons/bills.svg", iconAlt: "Bills" },
    { name: "wallet", href: "/dashboard/wallet", type: "iconsax", icon: CardPos },
    savings && { name: "savings", href: "/dashboard/savings", type: "image", iconName: "/icons/savings.svg", iconAlt: "Savings" },
    { name: "more", href: "/dashboard/more", type: "icon", icon: IoApps },
  ].filter(Boolean) as NavItem[];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-background shadow-lg px-6 flex justify-between items-center border-border  py-4">
      {navItems.map((item) => {
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);


        return (
          <Link key={item.name} href={item.href} className="flex flex-col items-center gap-1">

            {item.type === "icon" && (
              <item.icon size={22} className={isActive ? "text-[#2A2D7C]" : "text-gray-500"} />
            )}

            {item.type === "iconsax" && (
              <item.icon size={22} variant="Bold" className={isActive ? "text-[#2A2D7C]" : "text-gray-500"} />
            )}

            {item.type === "image" && (
              <Image
                src={isActive ? item.iconName!.replace(".svg", "-active.svg") : item.iconName!}
                alt={item.iconAlt || ""}
                width={22}
                height={22}
              />
            )}

            <span className={isActive ? "text-[#2A2D7C] text-sm" : "text-gray-500 text-sm"}>
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
