"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import LoginForm from "@/features/login/form";
import Otppage from "@/features/(auth)/components/OtpModal";

export default function Page() {
  const [isOtpModalOpen, setOtpModalOpen] = useState(false);
  
  const [otpEmail, setOtpEmail] = useState("");

  const handleOtpOpen = (email: string) => {
    setOtpEmail(email);
    setOtpModalOpen(true);
  };

  const handleClose = () => setOtpModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 pb-6">
      <div className="w-full md:max-w-md flex flex-col items-center justify-center">
        <h1 className="text-[24px] font-poppins font-semibold text-[#2A2D7C]">Welcome Back</h1>
        <p className="font-poppins text-[12px] text-[#1B1F26B8]">Continue from where you left off</p>
      </div>

      <LoginForm onOtpOpen={handleOtpOpen} />

      <div className="mt-6 flex items-center justify-center gap-4 flex-col">
        <p className="font-poppins text-center">
          New user? <Link href="/signup" className="text-[#2A2D7C] italic font-semibold cursor-pointer hover:underline">Sign up</Link>
        </p>
        <Image src="/images/logo2.svg" alt="logo" width={100} height={100} className="h-auto w-auto" />
      </div>

      <Otppage isOpen={isOtpModalOpen} onClose={handleClose} email={otpEmail} type="login" />
    </div>
  );
}
