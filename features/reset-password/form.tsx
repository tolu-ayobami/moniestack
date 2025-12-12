"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useresetMutation } from "./mutation";
import PasswordInput from "../(auth)/components/PasswordInput";
import PrimaryButton from "../(auth)/components/PrimaryButtons";
import { SuccessModal } from "@/components/modals/successmodal";
import { resetPasswordSchema, ResetPasswordFormData } from "./schema"

export default function ResetPasswordPage() {
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const router = useRouter();

    const { register, handleSubmit, formState: { errors, isSubmitting, isValid }, reset } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(resetPasswordSchema),
        mode: "onChange",
    });

    const mutation = useresetMutation();

    const onSubmit = (data: ResetPasswordFormData) => {
        mutation.mutate(data, {
            onSuccess: () => {
                toast.success("Password changed successfully!");
                setIsSuccessOpen(true);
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
                <h1 className="text-[24px] font-poppins font-semibold text-[#2A2D7C]">Reset Password</h1>
                <p className="font-poppins text-[12px] text-[#1B1F26B8]">Input new password</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                <PasswordInput label="New Password" register={register("password")} error={errors.password} />
                <PasswordInput label="Confirm New Password" register={register("confirmPassword")} error={errors.confirmPassword} />

                <div className="mt-8">
                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Login
                    </PrimaryButton>
                </div>

                <p className="mt-2 text-center font-poppins">
                    New user? <Link href="/signup" className="text-[#2A2D7C] italic font-semibold hover:underline">Sign up</Link>
                </p>
            </form>

            <SuccessModal
                isOpen={isSuccessOpen}
                onClose={() => setIsSuccessOpen(false)}
                title="Password changed"
                message="You have successfully changed your password"
                actionLabel="Back to Login"
                actionHref="/login"
                iconSrc="/icons/success.svg"
            />
        </div>
    );
}
