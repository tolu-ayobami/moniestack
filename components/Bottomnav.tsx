"use client";

import React from "react";
import Link from "next/link";
import { IoHome, IoApps, IoHomeOutline } from "react-icons/io5";
import { CardPos, MoreSquare } from "iconsax-reactjs";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useFeatures } from "@/context/featureContext";

type NavItem = {
  name: string;
  href: string;
  type: "icon" | "image" | "iconsax" | "iconify";
  icon?: any;
  iconName?: string;
  iconAlt?: string;
};

export default function BottomNav() {
  const { loans, savings, investments } = useFeatures();
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { name: "home", href: "/dashboard", type: "icon", icon: IoHomeOutline },

    loans && {
      name: "loans",
      href: "/dashboard/loans",
      type: "iconify",
      iconName: "solar:hand-money-linear",
    },

    { name: "wallet", href: "/dashboard/wallet", type: "iconsax", icon: CardPos },

    savings && {
      name: "savings",
      href: "/dashboard/savings",
      type: "iconify",
      iconName: "streamline:piggy-bank",
    },

    { name: "more", href: "/dashboard/more", type: "icon", icon: MoreSquare },
  ].filter(Boolean) as NavItem[];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-md border-t border-border px-5 py-3  md:hidden z-40 flex justify-between items-center">
      {navItems.map((item) => {
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.name}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1  transition-all"
          >
            <div
              className={`p-1 rounded-xl transition-colors ${isActive ? "bg-primary/5" : ""
                }`}
            >
              {/* React Icons */}
              {item.type === "icon" && item.icon && (
                <item.icon
                  size={22}
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                />
              )}

              {/* Iconsax */}
              {item.type === "iconsax" && item.icon && (
                <item.icon
                  size={22}
                  variant={isActive ? "Bold" : "Linear"}
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                />
              )}

              {/* Iconify */}
              {item.type === "iconify" && item.iconName && (
                <Icon
                  icon={item.iconName}
                  width={22}
                  height={22}
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                />
              )}

              {/* Image */}
              {item.type === "image" && item.iconName && (
                <Image
                  src={
                    isActive
                      ? item.iconName.replace(".svg", "-active.svg")
                      : item.iconName
                  }
                  alt={item.iconAlt || ""}
                  width={22}
                  height={22}
                  className={isActive ? "" : "grayscale opacity-70"}
                />
              )}
            </div>

            <span
              className={`text-[10px] font-medium tracking-tight ${isActive ? "text-primary" : "text-muted-foreground"
                }`}
            >
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
