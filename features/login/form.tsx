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

interface LoginFormProps {
    onOtpOpen: (email: string) => void;
}

export default function LoginForm({ onOtpOpen }: LoginFormProps) {

    const router = useRouter();
    const login = useLoginMutation();

    const { register, handleSubmit, watch, formState: { errors, isSubmitting }, reset } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
    });

    const email = watch("email");

    const onSubmit = (data: LoginInput) => {
        login.mutate(data, {
            onSuccess: () => {
                toast.success("Login successful");
                onOtpOpen(email);
                reset();
            },
            onError: (err: any) => {
                toast.error(err?.response?.data?.message || "Login failed");
                onOtpOpen(email);
            },
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
            <div className="flex flex-col gap-6">
                <TextInput
                    label="Email"
                    placeholder="you@example.com"
                    error={errors.email}
                    register={register("email")}
                />

                <PasswordInput
                    label="Password"
                    register={register("password")}
                    error={errors.password}
                />
            </div>

            <div className="mt-8">
                <PrimaryButton type="submit" loading={isSubmitting}>
                    Login
                </PrimaryButton>
            </div>
        </form>
    );
}
