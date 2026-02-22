"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { schema, FormData } from "./Schema";
import { useSignupMutation } from "./Mutation";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import TextInput from "@/features/(auth)/components/TextInput";
import PhoneInputField from "@/features/(auth)/components/PhoneInput";
import HeaderWithBack from "@/components/HeaderwithBack";
import DateInput from "@/components/Datepicker";


export default function ProfileForm() {

    const router = useRouter();
    const signup = useSignupMutation();

    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: { phone: "" },
    });



    const onSubmit = async (data: FormData) => {
        console.log(data)
        signup.mutate(data, {
            onSuccess: () => {
                toast.success("Account created successfully");
                router.push("/login");
                reset();
            },
            onError: (err: any) => {
                toast.error(err?.response?.data?.message || "Signup failed");
            },
        });
    };

    return (
        <div className="flex flex-col h-dvh">
            <HeaderWithBack title="Profile" subtitle="Lorem ipsum dolor acrt" />

            {/* Scrollable content area */}
            <div className="flex-1 overflow-y-auto px-4 pt-3 pb-28">
                <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                    <div className="gap-6 flex flex-col">

                        <div className="flex flex-1 w-full gap-3">
                            <TextInput
                                label="First Name"
                                placeholder="Tolu"
                                error={errors.firstName}
                                register={register("firstName")}
                            />
                            <TextInput
                                label="Last Name"
                                placeholder="Ayobami"
                                error={errors.lastName}
                                register={register("lastName")}
                            />
                        </div>

                        <TextInput
                            label="Email"
                            placeholder="you@example.com"
                            error={errors.email}
                            register={register("email")}
                        />

                        <PhoneInputField
                            value={watch("phone")}
                            onChange={(v) => setValue("phone", v, { shouldValidate: true })}
                            error={errors.phone}
                        />

                        <div className="w-full flex justify-between gap-3">
                            <div className="w-1/2 min-w-0">
                                <TextInput
                                    label="NIN"
                                    placeholder="747447657"
                                    error={errors.nin}
                                    register={register("nin")}
                                />
                            </div>
                            <div className="w-1/2 min-w-0">
                                <DateInput
                                    name="dob"
                                    label="Date of Birth"
                                    control={control}
                                    error={errors.dob}
                                />
                            </div>
                        </div>

                        <TextInput
                            label="State of residence"
                            placeholder="Lagos"
                            error={errors.state}
                            register={register("state")}
                        />

                        <TextInput
                            label="Home Address"
                            placeholder="Lekki Phase One"
                            error={errors.address}
                            register={register("address")}
                        />
                    </div>
                </form>
            </div>

            {/* Fixed button always visible at bottom */}
            <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-gray-100 px-4 py-4">
                <PrimaryButton
                    type="submit"
                    loading={isSubmitting}
                    onClick={handleSubmit(onSubmit)}
                    className="w-full"
                >
                    Continue
                </PrimaryButton>
            </div>
        </div>
    );
}