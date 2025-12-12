"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { usechangePasswordMutation } from "./mutation";
import { FormData, schema } from "./schema";
import PasswordInput from "../(auth)/components/PasswordInput";
import PrimaryButton from "../(auth)/components/PrimaryButtons";


export default function ChangePasswordPage() {
    const router = useRouter();

    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    const change = usechangePasswordMutation();

    const onSubmit = (data: FormData) => {
        change.mutate(data, {
            onSuccess: () => {
                toast.success("You have successfully changed your password");
                reset();
            },
            onError: (err: any) => {
                toast.error(err.response?.data?.message || "Something went wrong");
            },
        });
    };

    return (
        <div className="min-h-screen flex px-4 pb-6 flex-col justify-center">
            <div className="w-full md:max-w-md flex flex-col items-center justify-center">
                <h1 className="text-[24px] font-poppins font-semibold text-[#2A2D7C]">Change Password</h1>
                <p className="font-poppins text-[12px] text-[#1B1F26B8]">Input new password</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">

                  <PasswordInput
                    label="Old Password"
                    register={register("oldPassword")}
                    error={errors.oldPassword}
                />

                <PasswordInput
                    label="Password"
                    register={register("password")}
                    error={errors.password}
                />
                <PasswordInput
                    label="Confirm Password"
                    register={register("confirmPassword")}
                    error={errors.confirmPassword}
                />
                
                <div className="mt-8">
                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </div>

                <p className="mt-1 font-poppins text-center">
                    New user? <a href="/signup" className="text-[#2A2D7C] italic font-semibold hover:underline">Sign up</a>
                </p>
            </form>
        </div>
    );
}
