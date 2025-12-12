import React from 'react'
import Card from '../../components/loans/cards/Loancard'
import Image from "next/image";
import RecentTransactionsTable from "../../components/tables/table";
import { transactions } from '@/utils/transaction';
import { quickLinks } from '@/utils/quicklinks';


const Page = () => {


    return (
      <div className="flex flex-col gap-4 px-3 pb-20">
            <Card />

            <div className="mt-4 flex flex-col justify-center ">
                <p className="font-poppins text-sm text-[#141414] mb-2">Quick Links</p>
                <div  data-testid="quick-links" className=" flex gap-3 overflow-x-auto  scrollbar-hide py-1">
                    {quickLinks.map((link) => (
                        <button
                            key={link.name}
                            
                            className="flex-shrink-0 w-[90px] h-[60px] flex flex-col items-center justify-center bg-white shadow-md rounded-lg  hover:bg-[#2A2D7C] hover:text-white transition"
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

            <div  data-testid="recent-transactions" className=''>
                <RecentTransactionsTable transactions={transactions} />
            </div>

        </div >
    )
}

export default Page