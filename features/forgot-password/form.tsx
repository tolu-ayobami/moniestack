"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { forgotPasswordSchema, ForgotPasswordFormData } from "./schema";
import { useforgotMutation } from "./mutation";
import TextInput from "../(auth)/components/TextInput";
import PrimaryButton from "../(auth)/components/PrimaryButtons";
import Otppage from "@/features/(auth)/components/OtpModal";

export default function ForgotPasswordPage() {
    const [isOtpModalOpen, setOtpModalOpen] = useState(false);

    const handleClose = () => setOtpModalOpen(false);

    const { register, handleSubmit, watch, formState: { errors, isSubmitting, isValid }, reset } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
        mode: "onChange",
    });

    const email = watch("email");

    const mutation = useforgotMutation();

    const onSubmit = (data: ForgotPasswordFormData) => {
        mutation.mutate(data, {
            onSuccess: () => {
                toast.success("Reset link sent successfully");
                setOtpModalOpen(true);
                reset();
            },
            onError: (err: any) => {
                toast.error(err.response?.data?.message || "Something went wrong");
                
            },
        });
    };

    return (
        <div className="min-h-screen px-4 pb-6 flex flex-col justify-center">
            <div className="w-full md:max-w-md flex flex-col items-center justify-center">
                <h1 className="text-[24px] font-poppins font-semibold text-[#2A2D7C]">Forgot Password</h1>
                <p className="font-poppins text-[12px] text-[#1B1F26B8]">Enter Email Address to reset password</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                <TextInput
                    label="Email"
                    placeholder="you@example.com"
                    error={errors.email}
                    register={register("email")}
                />

                <div className="mt-8">
                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </div>

                <p className="mt-2 font-poppins text-center">
                    New user? <Link href="/signup" className="text-[#2A2D7C] italic font-semibold hover:underline">Sign up</Link>
                </p>
            </form>

            <Otppage isOpen={isOtpModalOpen} onClose={handleClose} email={email} type="reset-password" />
        </div>
    );
}
