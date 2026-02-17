"use client";

import React, { useState, useEffect, useRef } from "react";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { BiLoaderCircle } from "react-icons/bi";
import { toast } from "react-toastify";
import { VerifyOtpRequest, VerifyOtpResponse } from "@/interface/auth_types";
import { verifyOtp } from "@/services/auth";

type VerificationProps = {
  onClose: () => void;
  isOpen: boolean;
  email: string;
  otpReference?: string;
  type: "signup" | "login" | "reset-password";
};

const otpSchema = z.array(z.string().length(1)).length(4, "OTP must be exactly 4 digits");


const Otppage = ({ email, isOpen, type, onClose, otpReference }: VerificationProps) => {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(["", "", "", "",]);
  //const [onSuccess, setOnSuccess] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>(Array(4).fill(null));

  useEffect(() => {
    if (isOpen) {
      setOtp(["", "", "", "",]);
      inputRefs.current[0]?.focus();
    }
  }, [isOpen]);

  const handleClose = () => {
    setOtp(["", "", "", "",]);
    //setOnSuccess(false);
    onClose();
  };

  /* ================= INPUT HANDLERS ================= */
  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < otp.length - 1) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  /* ================= VERIFY OTP MUTATION ================= */
  const verifyOtpMutation = useMutation<VerifyOtpResponse, Error, VerifyOtpRequest>({
    mutationFn: verifyOtp,
    onSuccess: (res) => {
      toast.success(res.message);
      // redirect based on type
      if (type === "reset-password" && res.data.resetSessionId) {
        router.push(`/reset-password?token=${res.data.resetSessionId}`);
      } else {
        router.push("/dashboard");
      }

      handleClose();
    },
  });

  /* ================= RESEND OTP ================= */
  const resendOtpMutation = useMutation({
    mutationFn: async () => {
      await new Promise((res) => setTimeout(res, 500));
      console.log("Resend OTP for:", email);
      return true;
    },
  });

  const handleVerify = () => {
    otpSchema.parse(otp);
    verifyOtpMutation.mutate({ otp: otp.join(""), otpReference });
  };

  /* ================= UI ================= */
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center  bg-black/20 backdrop-blur-[2px]">
      <div className="bg-background w-full max-w-md rounded-t-2xl p-3  shadow-lg">
        <div className="py-5 rounded-2xl w-full relative px-3">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-[20px] text-center m-auto font-semibold text-primary-text">
              {type === "login" ? "Confirm Account" : "OTP Code"}
            </h1>
            <button onClick={handleClose} className="text-gray-500 text-xl">×</button>
          </div>

          <p className="text-sm text-foreground text-center">
            We sent the six(4) digit code to your mail <b>{email}</b>
          </p>

          {/* OTP BOXES */}
          <div className="flex justify-center gap-2 my-7">
            {otp.map((value, index) => (
              <input
                key={index}
                type="password"
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                ref={(el: HTMLInputElement | null) => {
                  inputRefs.current[index] = el;
                }}

                className="w-[70px] h-14 text-center text-xl bg-card border border-border font-semibold rounded-lg focus:ring-2 focus:ring-blue-900 outline-none"
              />
            ))}
          </div>

          <p className="text-sm text-foreground">
            Didn’t get the code?{" "}
            <span
              onClick={() => resendOtpMutation.mutate()}
              className="text-primary-text italic  font-semibold cursor-pointer hover:underline"
            >
              Resend
            </span>
          </p>

          <button
            disabled={verifyOtpMutation.isPending}
            onClick={handleVerify}
            className="w-full py-3 bg-[#07187A] text-white rounded-lg mt-8"
          >
            {verifyOtpMutation.isPending ? (
              <BiLoaderCircle className="animate-spin mx-auto" />
            ) : (
              "Continue"
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Otppage;
