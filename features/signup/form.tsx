"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { schema, FormData, passwordRegex } from "./schema";
import { useSignupMutation } from "./mutation";
import PrimaryButton from "../(auth)/components/PrimaryButtons";
import TextInput from "../(auth)/components/TextInput";
import PasswordInput from "../(auth)/components/PasswordInput";
import Link from "next/link"
import PhoneInputField from "../(auth)/components/PhoneInput";
import PasswordRequirements from "../(auth)/components/Passwordrequirement";
import ConsentCheckbox from "../(auth)/components/Consentcheckbox";
import DateInput from "@/components/Datepicker";
import Otppage from "@/components/modals/OtpModal";
import SelectInput from "@/components/selectinput";


const USER_TYPE_OPTIONS = [
    { value: "FEDERAL_GOVT", label: "Federal Government Employee" },
    { value: "STATE_GOVT", label: "State Government Employee" },
    { value: "NYSC", label: "NYSC Member" },
    { value: "SELF_EMPLOYED", label: "Self Employed" },
];

export default function SignupForm() {

    const router = useRouter();
    const signup = useSignupMutation();

    const [isOtpModalOpen, setOtpModalOpen] = useState(false);

    const [otpReference, setOtpReference] = useState("");

    const handleClose = () => setOtpModalOpen(false);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: { phone: "", dob: "", userType: undefined as any },
    });

    const passwordValue = watch("password") || "";

    const email = watch("email");

    const requirements = {
        capital: passwordRegex.capital.test(passwordValue),
        lowercase: passwordRegex.lowercase.test(passwordValue),
        number: passwordRegex.number.test(passwordValue),
        special: passwordRegex.special.test(passwordValue),
        minLength: passwordRegex.minLength.test(passwordValue),
    };

    const onSubmit = (data: FormData) => {
        signup.mutate(data, {
            onSuccess: (res) => {
                const { requiresOtp, otpReference } = res.data;
                if (requiresOtp && otpReference) {
                    toast.success("Verification code sent to your email");
                    setOtpReference(res.data.otpReference);
                    setOtpModalOpen(true);
                } else {
                    // Otherwise, go to login
                    toast.success(res.message);
                    router.push("/login");
                    reset();
                }
            },
            onError: (err: any) => {
                toast.error(err?.response?.data?.message || "Signup failed");
            },
        });
    };

    return (
        <div className="min-h-screen flex flex-col  bg-moniestack-gradient  items-center px-4 pb-6 pt-6">
            <div className="w-full max-w-md">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-[24px] font-poppins font-semibold text-primary-text">
                        Create Account
                    </h1>
                    <p className="font-poppins text-[12px] text-primary-text">
                        Input your personal information below
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                    <div className="flex flex-1 w-full gap-3">
                        <TextInput
                            label="First Name"
                            placeholder="firstname"
                            error={errors.firstName}
                            register={register("firstName")}
                        />

                        <TextInput
                            label="Last Name"
                            placeholder="lastname"
                            error={errors.lastName}
                            register={register("lastName")}
                        />
                    </div>

                    <TextInput
                        label="Email"
                        placeholder="input email address"
                        error={errors.email}
                        register={register("email")}
                    />

                    <PhoneInputField
                        value={watch("phone")}
                        onChange={(v) => setValue("phone", v, { shouldValidate: true })}
                        error={errors.phone}
                    />


                    <SelectInput
                        label="What best describes you?"
                        name="userType"
                        control={control}
                        options={USER_TYPE_OPTIONS}
                        placeholder="Select your category"
                        error={errors.userType}
                    />

                    <div className="w-full flex justify-between gap-3">

                        {/* <div className="w-1/2 min-w-0">
                            <TextInput
                                label="NIN"
                                type="number"
                                placeholder="747447657"
                                error={errors.nin}
                                register={register("nin")}
                            />
                        </div> */}

                        <div className="w-full">
                            <DateInput
                                name="dob"
                                label="Date of Birth"
                                control={control}
                                error={errors.dob}
                            />
                        </div>

                    </div>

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

                    <PasswordRequirements requirements={requirements} />

                    <ConsentCheckbox register={register} error={errors.consent} />

                    <PrimaryButton type="submit" loading={signup.isPending}>
                        Sign up
                    </PrimaryButton>

                    <p className="text-center mt-1">
                        Got an account?{" "}
                        <Link href="/login" className="text-primary-text italic font-semibold">
                            Sign in
                        </Link>
                    </p>
                </form>
            </div>

            <Otppage
                isOpen={isOtpModalOpen}
                onClose={handleClose}
                email={email}
                otpReference={otpReference}
                type="signup"
            />
        </div>
    );
}
