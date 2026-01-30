"use client";
import React, { useState } from 'react'
import { moreLinks } from "@/utils/more";;
import MoreItem from "@/components/more/MoreItem";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";
import Link from 'next/link';

export default function MoreList() {

  const [isActive, setIsActive] = useState(true);

  return (
    <>
      <HeaderWithBack title="More" subtitle="Lorem ipsum dolor acrt" />

      <div className='px-4 '>

        <div className="flex justify-between items-center mt-8">
          <div className="flex gap-2 items-center">
            <Image src="/icons/biometric.svg" alt="scan" width={30} height={30} />
            <p>Enable Biometrics</p>
          </div>

          <button
            onClick={() => setIsActive(!isActive)}
            className={`relative inline-flex h-6  w-10  items-center rounded-full transition-colors focus:outline-none border border-[2px] ${isActive ? 'bg-blue-500' : 'bg-white'
              }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-[#C2D0D6] transition-transform ${isActive ? 'translate-x-5' : 'translate-x-1'
                }`}
            />
          </button>

        </div>

        <div className='mt-6 grid grid-cols-2 gap-3 items-center'>
          {moreLinks.map((item) => (
            <MoreItem
              key={item.href}
              label={item.label}
              href={item.href}
              image={item.image}
            />
          ))}
        </div>

        <div className="float-right flex flex-col gap-2 shadow-sm border-grey-500 border-[1px] px-5 py-7 justify-center items-center flex-1 rounded-lg mt-3 w-[50%]">
          <Image src="/icons/logout.svg" alt="logout" width={30} height={30} />
          <span className="text-xs">Logout</span>
        </div>

      </div>
    </>
  );
}
