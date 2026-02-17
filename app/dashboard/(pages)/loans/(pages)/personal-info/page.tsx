"use client"
import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ClipLoader from "react-spinners/ClipLoader";
import "react-phone-input-2/lib/style.css";
import { useMutation } from "@tanstack/react-query";
import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { toast } from 'react-toastify'
import { personalSchema, personalinfoform } from '@/components/loans/Schemas';
import HeaderWithBack from '@/components/HeaderwithBack';
import TextInput from '@/features/(auth)/components/TextInput';
import PrimaryButton from '@/features/(auth)/components/PrimaryButtons';
import PhoneInputField from '@/features/(auth)/components/PhoneInput';
import DateInput from '@/components/Datepicker';
import SelectInput from '@/components/selectinput';

const ageConfirmation = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
];
const Gender = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
];

const Page = () => {
    const [verify, setVerify] = useState(false)

    const [bvnValidated, setBvnValidated] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isValid },
        watch,
        setValue,
        control,
    } = useForm<personalinfoform>({
        resolver: zodResolver(personalSchema),
        mode: "onChange",
        defaultValues: {
            phone: "",
            ageConfirmation: "yes",
            gender: "male",
            email: "",
            firstName: "",
            lastName: "",
            bvn: "",
            dob: "",
        } satisfies Partial<personalinfoform>
    });
    const watchAge = watch("ageConfirmation");

    const bvnMutation = useMutation({
        mutationFn: async (bvn: string) => {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bvn }),
            });

            if (!response.ok) throw new Error("Failed to validate BVN");

            return response.json();
        },
    });


    const handleValidateBvn = () => {
        const bvnValue = watch("bvn")
        setVerify(true);

        bvnMutation.mutate(bvnValue, {
            onSuccess: (data) => {
                if (data.isValid) {
                    toast.success("BVN validated successfully");
                    setBvnValidated(true);
                } else {
                    toast.error(data.message || "BVN is invalid");
                    setBvnValidated(false);
                }
                setVerify(false);
            },
            onError: () => {
                toast.error("Error validating BVN");
                setBvnValidated(false);
                setVerify(false);
            },
        });
    };

    const onSubmit = async (data: personalinfoform) => {
        if (!bvnValidated) {
            toast.error("Please validate your BVN before submitting");
            return;
        }
        console.log("Form submitted", data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        toast.success("successfull")
        router.push("/dashboard/loans/employment-details")
    };

    const router = useRouter()
    return (
        <div className=''>
            <HeaderWithBack
                title="Personal Information"
                subtitle="Fill the details below to apply for loan"
            />
            <div className='px-4 pb-6'>

                <form data-testid="form" onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">

                    <SelectInput
                        label="Are you older than 18years ?"
                        name="ageConfirmation"
                        control={control}
                        options={ageConfirmation}
                        placeholder="Select your category"
                        error={errors.ageConfirmation}
                    />

                    {watchAge === "yes" && (
                        <div className='flex gap-2'>
                            <Image src="/icons/info 1.svg" alt='logo' width={20} height={20} />
                            <p className="text-sm text-[#2A2D7C] italic">You are hereby consenting you are of legal age</p>
                        </div>
                    )}

                    <TextInput
                        label="Email"
                        placeholder="you@example.com"
                        error={errors.email}
                        register={register("email")}
                    />

                    <div className="flex gap-2">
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

                    <PhoneInputField
                        value={watch("phone")}
                        onChange={(v) => setValue("phone", v, { shouldValidate: true })}
                        error={errors.phone}
                    />

                    <div className="flex flex-col space-y-1">
                        <label className="text-sm text-foreground font-poppins">BVN</label>
                        <div className='w-full flex'>
                            <input
                                type="text"
                                id="bvn"
                                {...register("bvn")}
                                placeholder="Enter your BVN"
                                className="w-full rounded-l-lg bg-card border border-border px-3 py-3 text-sm outline-none"
                            />
                            <button
                                type="button"
                                data-testid="validate-btn"
                                onClick={handleValidateBvn}
                                className="px-3 py-2 bg-[#2A2D7C] text-white rounded-r-lg text-sm w-[190px]"
                            >
                                {verify ?
                                    <ClipLoader size={24} color="#ffffff" /> : "Validate"}
                            </button>
                        </div>
                        <div className='flex gap-2'>
                            {errors.bvn &&
                                <div className='flex gap-2'>
                                    <Image src="/icons/info 1.svg" alt='logo' width={20} height={20} />
                                    <span className="text-[#2A2D7C] italic text-sm">{errors.bvn.message}</span>
                                </div>}
                        </div>

                    </div>

                    <div className='flex gap-2'>

                        <div className="w-full">
                            <SelectInput
                                label="Gender"
                                name="gender"
                                control={control}
                                options={Gender}
                                placeholder="Select your gender"
                                error={errors.gender}
                            />
                        </div>

                        <div className="w-full">
                            <DateInput
                                name="dob"
                                label="Date of Birth"
                                control={control}
                                error={errors.dob}
                            />
                        </div>
                    </div>

                    <div className="mt-10">
                        <PrimaryButton type="submit" loading={isSubmitting}>
                            Continue
                        </PrimaryButton>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default Page




