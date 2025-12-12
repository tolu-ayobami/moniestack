"use client";
import Link from "next/link";
import Image from "next/image";

export default function ResetSuccess() {
    return (
        <div className="min-h-screen px-4 pb-6 flex flex-col items-center justify-center text-center">

            <Image src="/icons/success.svg"  data-testid="success-img" alt="Success" width={120} height={120} />

            <h1 className="text-2xl font-semibold font-poppins text-[#0D1227] mt-6">
                Password changed
            </h1>

            <p className="text-gray-600 mt-2 text-sm font-poppins max-w-xs">
                You have successfully changed your password
            </p>


            <p className="font-poppins mt-2 ">
                Back to 
                <Link
                    href="/login"
                     data-testid="login-btn"
                    className=" w-full ml-2 py-3 text-[#0D1227] rounded-lg font-semibold"
                >
                    Login
                </Link>
            </p>

        </div>
    );
}
