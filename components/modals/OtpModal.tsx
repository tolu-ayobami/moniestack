"use client";
import React, { useState, useEffect, useRef } from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { BiLoaderCircle } from "react-icons/bi";


type VerificationProps = {
  onClose: () => void;
  isOpen: boolean;
  email: string;
  type: "login" | "reset-password";
};


const otpSchema = z
  .array(z.string().length(1, "Each digit must be 1 character"))
  .length(4, "OTP must be exactly 4 digits");

const Otppage = ({ email, isOpen, type, onClose }: VerificationProps) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [onSuccess, setOnSuccess] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>(Array(4).fill(null));


  useEffect(() => {
    if (isOpen) {
      setOtp(["", "", "", ""]);
      inputRefs.current[0]?.focus();
    }
  }, [isOpen]);


  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };


  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleClose = () => {
    setOtp(["", "", "", ""]);
    setOnSuccess(false);
    onClose();
  };


  const verifyOtpMutation = useMutation({
    mutationFn: async (otpArr: string[]) => {
      const code = otpArr.join("");
      otpSchema.parse(otpArr);

      const res = await fetch("/", {
        method: "POST",
        body: JSON.stringify({ email, otp: code }),
      });
      if (!res.ok) throw new Error("Invalid OTP");

      return res.json();
    },
    onSuccess: () => {
      setOnSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 1200);
    },
  });


  const resendOtpMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Failed to resend OTP");
      return res.json();
    },
  });

  if (!isOpen) return null;

  return (
    <div onClick={onClose} data-testid="otp-page" className="fixed inset-0 z-50 flex items-end justify-center px-3 bg-black/2 backdrop-blur-[2px]">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 mb-6 shadow-lg">
        {!onSuccess ? (
          <div className="bg-white  py-8 rounded-2xl w-full max-w-md relative">
            <div className="flex justify-between items-center mb-2">
              <h1 className='text-[24px] text-center m-auto font-poppins font-semibold text-[#2A2D7C]'>{type === "login" ? "Confirm Account" : "Otp code"}</h1>
              <button onClick={handleClose} data-testid="cancel-btn" className="text-gray-500 text-xl">
                ×
              </button>
            </div>

            <p  data-testid="email-msg" className="text-[12px] text-gray-600 text-center">
              We sent the six(6) digit code to your mail
              johndoe@gmail.com
              <b>{email}</b>.
            </p>


            <div data-testid="otp-box" className="w-full flex justify-center gap-2 my-6">
              {otp.map((value, index) => (
                <input
                  key={index}
                  type="password"
                  maxLength={1}
                  data-testid="otp-input"
                  value={value}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el: HTMLInputElement | null) => {
                    inputRefs.current[index] = el;
                  }}

                  className="w-1/4 h-[60px] text-center text-xl bg-gray-100 font-semibold rounded-lg
                focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              ))}
            </div>

            <p className="text-sm font-poppins text-gray-600 mt-1">
              Didn’t get the code?{" "}
              <span
                className="text-[#2A2D7C] italic font-semibold cursor-pointer hover:underline"
                data-testid="resend-link"
                onClick={() => resendOtpMutation.mutate()}
              >
                Resend code
              </span>
            </p>

            <button
              disabled={verifyOtpMutation.isPending}
              data-testid="continue-btn"
              onClick={() => verifyOtpMutation.mutate(otp)}
              className="w-full cursor-pointer  py-3 bg-[#0D1227] text-white rounded-lg mt-10">
              {verifyOtpMutation.isPending ? (
                <BiLoaderCircle className="animate-spin mx-auto" />
              ) : (
                "Continue"
              )}
            </button>
          </div>
        ) : (
          <div data-testid="success-msg" className="bg-white px-8 py-10 rounded-2xl text-center w-full max-w-md">
            <h1 className="text-lg font-semibold text-green-600">
              OTP Verified Successfully
            </h1>
          </div>
        )}

      </div>
    </div>
  );
};

export default Otppage;
