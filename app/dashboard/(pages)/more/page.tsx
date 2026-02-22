"use client";
import React, { useEffect, useState } from 'react';
import { moreLinks } from "@/utils/more";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";
import Link from 'next/link';
import { ChevronRight, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAppSettings } from '@/store/useAppsettings';
import { useRouter } from 'next/navigation';

export default function MoreList() {
  const { theme, setTheme } = useTheme();
  const { biometricsEnabled, toggleBiometrics } = useAppSettings();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;


  const isDark = theme === 'dark';


  return (
    <div className="flex flex-col h-vh bg-moniestack-gradient">
      <HeaderWithBack title="More" subtitle="Account settings and support" />

       <div className="flex-1 overflow-y-auto px-4 mt-6 pb-24">

        {/* Dark Mode Toggle */}
        <div className="bg-card rounded-xl p-4 flex justify-between items-center shadow-sm border border-border mb-4">
          <div className="flex gap-3 items-center">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-900/30' : 'bg-purple-50'}`}>
              {isDark ? (
                <Moon size={24} className="text-purple-400" />
              ) : (
                <Sun size={24} className="text-purple-600" />
              )}
            </div>
            <p className="font-medium text-card-foreground">Dark Mode</p>
          </div>

          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDark ? 'bg-purple-600' : 'bg-gray-200'
              }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDark ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
        </div>

        {/* Biometrics Toggle */}
        <div className="bg-card rounded-xl p-4 flex justify-between items-center shadow-sm border border-border mb-4">
          <div className="flex gap-3 items-center">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-900/30' : 'bg-blue-50'}`}>
              <Image
                src="/icons/biometric.svg"
                alt="scan"
                width={24}
                height={24}
              />
            </div>
            <p className="font-medium text-card-foreground">Enable Biometrics</p>
          </div>

          <button
            onClick={toggleBiometrics}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${biometricsEnabled ? 'bg-blue-600' : isDark ? 'bg-gray-600' : 'bg-gray-200'
              }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${biometricsEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
        </div>

        {/* More Links */}
        <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
          {moreLinks.map((item, index) => (
            <Link
              href={item.href}
              key={item.href}
              className={`flex items-center justify-between p-4 hover:bg-secondary transition-colors ${index !== moreLinks.length - 1 ? 'border-b border-border' : ''
                }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-secondary rounded-full">
                  <Image src={item.image} alt={item.label} width={22} height={22} />
                </div>
                <span className="font-medium text-card-foreground text-sm">{item.label}</span>
              </div>

              <ChevronRight size={18} className="text-muted-foreground" />
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button onClick={() => router.push("/login")} className="w-full mt-6 bg-card flex items-center justify-center gap-2 p-4 rounded-xl shadow-sm border border-border text-red-500 font-semibold active:scale-95 transition-all mb-16">
          <Image src="/icons/logout.svg" alt="logout" width={20} height={20} />
          <span>Logout</span>
        </button>

      </div>
    </div>
  );
}