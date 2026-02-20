"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { loginSchema, LoginInput } from "./schema";
import { useLoginMutation } from "./mutation";
import PasswordInput from "../(auth)/components/PasswordInput";
import PrimaryButton from "../(auth)/components/PrimaryButtons";
import TextInput from "../(auth)/components/TextInput";
import Image from "next/image";
import Link from "next/link";
import Otppage from "@/components/modals/OtpModal";

export default function LoginForm() {

    const router = useRouter();
    const login = useLoginMutation();

    const [isOtpModalOpen, setOtpModalOpen] = useState(false);

    const [otpReference, setOtpReference] = useState("");

    const handleClose = () => setOtpModalOpen(false);

    const { register, handleSubmit, watch, formState: { errors, isSubmitting }, reset } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
    });

    const email = watch("email");

    const onSubmit = (data: LoginInput) => {
        login.mutate(data, {
            onSuccess: (res) => {
                const { user, token, requiresOtp, otpReference } = res.data;

                if (user.role === "manager") {
                    router.push("/manager");
                } else {
                    router.push("/dashboard");
                }

                if (requiresOtp && otpReference) {
                    toast.success("Verification code sent to your email");
                    setOtpReference(res.data.otpReference);
                    setOtpModalOpen(true);
                    return;
                } else {
                    toast.success("Login successful");
                    router.push("/dashboard");
                    reset();
                    return;
                }



            },

            onError: (err: any) => {
                toast.error(err?.response?.data?.message || "Login failed");
            },
        });

    };

    return (
        <div className="min-h-screen flex flex-col bg-moniestack-gradient justify-center items-center px-4 pb-6">
            <div className="w-full max-w-md">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-[24px] font-poppins font-semibold text-primary-text">Welcome Back!</h1>
                    <p className="font-poppins text-[12px] text-primary-text">Continue from where you left off</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                    <div className="flex flex-col gap-6">
                        <TextInput
                            label="Email"
                            placeholder="input your email address"
                            error={errors.email}
                            register={register("email")}
                        />

                        <PasswordInput
                            label="Password"
                            register={register("password")}
                            error={errors.password}
                        />
                    </div>

                    <p className="text-sm"> Forgot Password? <Link href="/forgot-password" className="text-sm text-center text-foreground italic font-semibold cursor-pointer hover:underline">Reset here</Link></p>

                    <div className="mt-6">
                        <PrimaryButton type="submit" loading={login.isPending}>
                            Login
                        </PrimaryButton>
                    </div>

                    <div className="flex items-center justify-center flex-col">
                        <p className="text-sm font-poppins text-center">
                            New user? <Link href="/signup" className="text-foreground text-sm italic font-semibold cursor-pointer hover:underline">Sign up</Link>
                        </p>
                        <Image src="/images/logo2.svg" alt="logo" width={100} height={100} className="w-auto mt-10 mb-4" />
                    </div>
                </form>
            </div>

            <Otppage
                isOpen={isOtpModalOpen}
                onClose={handleClose}
                email={email}
                otpReference={otpReference}
                type="login"
            />
        </div>
    );
}
