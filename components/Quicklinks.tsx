"use client"
import React from 'react'
import { quickLinks } from '@/utils/quicklinks';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Quicklinks = () => {
  const router = useRouter()
  return (
    <div>
      <div className="mt-4 flex flex-col justify-center ">
        <p className="font-poppins text-sm text-foreground mb-2">Quick Links</p>
        <div data-testid="quick-links" className="flex gap-3 overflow-x-auto  scrollbar-hide py-1">
          {quickLinks.map((link) => (

            <button
              key={link.name}
              onClick={() => router.push("/dashboard/bills")}
              className="w-[90px] flex shrink-0 flex-col items-center justify-center bg-card border border-border shadow-sm text-foreground px-3 py-2 rounded-xl "
            >
              {link.icon}
              <span className="text-[10px] mt-2 font-medium">{link.name}</span>
            </button>

          ))}
        </div>
      </div>
    </div>
  )
}

export default Quicklinks