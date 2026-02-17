"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import { forgotPasswordSchema, ForgotPasswordFormData } from "./schema";
import { useForgotPasswordMutation } from "./mutation";

import TextInput from "../(auth)/components/TextInput";
import PrimaryButton from "../(auth)/components/PrimaryButtons";
import Otppage from "@/components/modals/OtpModal";

export default function ForgotPasswordPage() {
  const [isOtpModalOpen, setOtpModalOpen] = useState(false);

  const [otpReference, setOtpReference] = useState("");

  const handleClose = () => setOtpModalOpen(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
  });

  const email = watch("email");

  const mutation = useForgotPasswordMutation();

  const onSubmit = (data: ForgotPasswordFormData) => {
    mutation.mutate(data, {
      onSuccess: (res) => {
        if (res.data.requiresOtp) {
          toast.success(res.message);
          setOtpReference(res.data.otpReference);
          setOtpModalOpen(true);
        }
        //reset();
      },

      onError: (err: any) => {
        toast.error(err?.data?.message || "Failed to send code");
      },
    });
  };

  return (
    <div className="min-h-screen px-4 pb-6 flex flex-col justify-center">
      <div className="w-full md:max-w-md flex flex-col items-center justify-center">
        <h1 className="text-[24px] font-semibold text-[#2A2D7C]">
          Forgot Password
        </h1>

        <p className="text-[12px] text-[#1B1F26B8]">
          Enter Email Address to reset password
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
        <TextInput
          label="Email"
          placeholder="input email address"
          error={errors.email}
          register={register("email")}
        />

        <div className="mt-5">
          <PrimaryButton type="submit" loading={mutation.isPending}>
            Continue
          </PrimaryButton>
        </div>

        <p className="mt-2 text-center">
          New user?{" "}
          <Link href="/signup" className="text-[#2A2D7C] font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </form>

      <Otppage
        isOpen={isOtpModalOpen}
        onClose={handleClose}
        email={email}
        otpReference={otpReference}
        type="reset-password"
      />
    </div>
  );
}
