import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Page = () => {
    return (
        <div className="bg-[#0D1227] p-2 flex flex-col items-center justify-center gap-10 min-h-screen">

            <div className="flex flex-col items-center text-white text-center">
                <h1 className="font-poppins text-white text-2xl">Request Successful</h1>
                <p className="w-[80%] text-white font-poppins text-sm">
                    Loan has been successfully disbursed into your wallet
                </p>
            </div>

            <div className="flex flex-col items-center text-white w-full gap-10">

                <div className="flex flex-col gap-3 items-center justify-center">
                    <Image src="/images/success.png" alt="logo" width={100} height={100} />

                    <p className="text-sm font-poppins text-white mt-2">Loan Amount</p>
                    <h1 className="font-poppins text-3xl font-semibold">₦150,000</h1>
                </div>

                <div className="flex gap-8">
                    <div className="flex flex-col items-center">
                        <p className="text-sm font-poppins">Loan Term</p>
                        <p className="font-semibold font-poppins">6 MONTHS</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <p className="text-sm font-poppins">Interest Rate</p>
                        <p className="font-semibold font-poppins">7%</p>
                    </div>
                </div>

                <div className="flex gap-8">
                    <div className="flex flex-col items-center">
                        <p className="text-sm font-poppins">Monthly Repayment</p>
                        <p className="font-semibold font-poppins">₦45,000</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <p className="text-sm font-poppins">Total Repayment</p>
                        <p className="font-semibold font-poppins">₦850,000</p>
                    </div>
                </div>

            </div>
            <Link href="/dashboard" className='w-[80%]'>
                <button
                    type="submit"
                    className="bg-white w-full text-[#0D1227] py-3 rounded-lg flex justify-center items-center"
                >
                    Get Started
                </button>
            </Link>

        </div>
    )
}

export default Page
