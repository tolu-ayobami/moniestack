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
        <p className="font-poppins text-sm text-[#141414] mb-2">Quick Links</p>
        <div data-testid="quick-links" className=" flex gap-3 overflow-x-auto  scrollbar-hide py-1">
          {quickLinks.map((link) => (
            
            <button
              key={link.name}
                onClick={()=> router.push("/dashboard/bills")}
              className="flex-shrink-0 w-[90px] h-[60px] flex flex-col items-center justify-center bg-white shadow-md rounded-lg "
            >
              <Image
                src={link.icon}
                alt={link.name}
                width={30}
                height={30}
                className="object-contain"
              />
              <span className="text-xs mt-1">{link.name}</span>
            </button>
           
          ))}
        </div>
      </div>
    </div>
  )
}

export default Quicklinks