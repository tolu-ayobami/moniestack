"use client";
import React, { useState } from 'react';
import BalanceCard from '@/components/savings/cards/Savingscard';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Image from 'next/image';
import Link from 'next/link';
import { challenges, savingTypes } from '@/utils/savingsdata';


const Page = () => {

  const [confirmPassword, setConfirmPassword] = useState<Record<number, boolean>>({});

  function toggleOldPsw(id: number) {
    setConfirmPassword((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <div className="flex flex-col gap-6 px-4 pb-20">
           <BalanceCard
             title="Savings Account"
             amount={1000000}   
             loading={false}      
             backgroundImage="/images/wave.png"
           />

      <div>
        <p className="font-poppins font-semibold text-[#858CA0] mb-3">Savings Challenge</p>

        <div className="flex overflow-x-auto gap-4 scrollbar-hide ">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`flex-shrink-0 w-64 rounded-lg p-4 shadow-md flex flex-col gap-4`}
              style={{ backgroundColor: challenge.bgColor }}
            >
              <p className="font-poppins font-semibold text-[#2A2D7C]">{challenge.title}</p>
              <div className="flex justify-between">
                <div>
                  <p className="font-poppins text-[10px] text-[#2A2D7C]">Members</p>
                  <p className="font-semibold font-poppins">{challenge.members.toLocaleString()}</p>
                </div>
                <div>
                  <p className="font-poppins text-[10px] text-[#2A2D7C]">Amount each</p>
                  <p className="font-semibold font-poppins">₦{challenge.amountEach.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-10'>
          <p className="font-poppins font-semibold text-[#858CA0] mb-3">Saving Types</p>

          {savingTypes.map((type) => (
            <Link key={type.id} href={type.link}>
              <div
                key={type.id}
                className="p-5 rounded-xl mb-5"
                style={{ backgroundColor: type.bgColor, border: `1px solid ${type.borderColor}` }}
              >
                <div className='flex justify-between'>
                  <div className='flex gap-2 items-center'>
                    <p className="font-poppins font-semibold text-[#2A2D7C]">{type.title}</p>

                    <span
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleOldPsw(type.id);
                      }}
                    >
                      {confirmPassword[type.id] ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>

                  <div
                    className='rounded-lg p-1 flex justify-center items-center w-fit'
                    style={{ backgroundColor: type.rateBg }}
                  >
                    <p className='text-[#14AE5C] text-[8px] font-poppins'>{type.rate}</p>
                  </div>
                </div>

                <div className='flex gap-3 mt-5'>
                  <div className='w-full flex flex-col gap-3'>
                    <div>
                      <p className="font-poppins text-[10px] text-[#2A2D7C]">Amount saved</p>
                      <p className="font-semibold font-poppins">
                        {confirmPassword[type.id] ? `₦${type.amountSaved.toLocaleString()}` : "****"}
                      </p>
                    </div>

                    <button className=' bg-[#D2DDE3] flex gap-3 justify-center rounded-lg p-2'>
                      <p>Add</p>
                      <Image src="/icons/add-circle.svg" alt="circle" width={23} height={23} />
                    </button>
                  </div>

                  <div className=' w-full flex flex-col gap-3'>
                    <div>
                      <p className="font-poppins text-[10px] text-[#2A2D7C]">Interest earned</p>
                      <p className="font-semibold font-poppins">
                        {confirmPassword[type.id] ? `₦${type.interestEarned.toLocaleString()}` : "****"}
                      </p>
                    </div>

                    <button className=' bg-[#D2DDE3] flex gap-3 justify-center rounded-lg p-2'>
                      <p>Withdraw</p>
                      <Image src="/icons/arrow-down.svg" alt="circle" width={23} height={23} />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Page;
