"use client"
import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ClipLoader from "react-spinners/ClipLoader";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useMutation } from "@tanstack/react-query";
import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { toast } from 'react-toastify'
import { personalSchema, personalinfoform } from '@/components/loans/Schemas';
import HeaderWithBack from '@/components/HeaderwithBack';
import TextInput from '@/features/(auth)/components/TextInput';
import PrimaryButton from '@/features/(auth)/components/PrimaryButtons';

const ageConfirmation = ["yes", "no"];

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
            ageConfirmation: "",
            gender: "",
            email: "",
            firstName: "",
            lastName: "",
            bvn: "",
            dob: "",
        }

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
        <div className='pt-4'>
            <HeaderWithBack
                title="Personal Information"
                subtitle="Fill the details below to apply for loan"
            />
            <div className='px-4 pb-6'>

                <form data-testid="form" onSubmit={handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">

                    <div className="flex flex-col gap-1">
                        <h1 className="text-sm text-gray-700 font-poppins">Are you older than 18years ?</h1>

                        <Controller
                            name="ageConfirmation"
                            control={control}
                            render={({ field }) => (
                                <Listbox value={field.value} onChange={field.onChange}>
                                    <div className="relative">
                                        <Listbox.Button className="w-full border px-3 py-2 rounded-lg text-left flex justify-between">
                                            {field.value || "Select "}
                                            <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                                        </Listbox.Button>

                                        <Listbox.Options className="absolute mt-1 w-full bg-white rounded-lg shadow-md">
                                            {ageConfirmation.map((org) => (
                                                <Listbox.Option
                                                    key={org}
                                                    value={org}
                                                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                                                >
                                                    {org}
                                                </Listbox.Option>
                                            ))}
                                        </Listbox.Options>
                                    </div>
                                </Listbox>
                            )}
                        />
                        {errors.ageConfirmation && (
                            <span className="text-red-500 text-sm">
                                {errors.ageConfirmation.message}
                            </span>
                        )}
                    </div>


                    {watchAge === "yes" && (
                        <div className='flex gap-2'>
                            <Image src="/icons/info 1.svg" alt='logo' width={20} height={20} />
                            <p className="text-sm text-[#2A2D7C] italic">You are hereby consenting you are of legal age</p>
                        </div>
                    )}




                    <div className="flex flex-col space-y-1">
                        <label className="text-sm text-gray-700 font-poppins">Email</label>
                        <input
                            type="email"
                            id='email'
                            {...register("email")}
                            placeholder="tolu@gmail.com"
                            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none"
                        />
                        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                    </div>

                    <div className="flex gap-2">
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

                    <div className="flex flex-col space-y-1">
                        <label htmlFor="email" className="text-sm  text-gray-700 font-poppins">
                            Phone number
                        </label>

                        <PhoneInput
                            data-testid="phonenumber"
                            country={'ng'}
                            value={watch("phone")}
                            onChange={(value) => setValue("phone", value, { shouldValidate: true })}
                            containerClass="w-full mt-2 bg-white"
                            inputClass="!w-full px-3 py-5 !rounded-md border outline-none text-sm"
                            buttonClass="!rounded-md bg-white"
                            dropdownClass="text-sm bg-white"
                        />
                        {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}

                    </div>


                    <div className="flex flex-col space-y-1">
                        <label className="text-sm text-gray-700 font-poppins">BVN</label>
                        <div className='w-full flex'>
                            <input
                                type="text"
                                id="bvn"
                                {...register("bvn")}
                                placeholder="Enter your BVN"
                                className="w-full rounded-l-lg border border-gray-300 px-3 py-3 text-sm outline-none"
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
                        <div className=" w-full flex flex-col space-y-1">
                            <label className="text-sm text-gray-700 font-poppins">Gender</label>
                            <select data-testid="gender" {...register("gender")} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none">
                                <option value="">Select an option</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                            {errors.gender && <span className="text-red-500 text-sm">{errors.gender.message}</span>}
                        </div>


                        <div className="w-full flex flex-col space-y-1">
                            <label className="text-sm text-gray-700 font-poppins">Date of birth</label>
                            <input
                                type="date"
                                id="dob"
                                {...register("dob")}
                                className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none"
                            />
                            {errors.dob && <span className="text-red-500 text-sm">{errors.dob.message}</span>}
                        </div>
                    </div>


                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </form>

            </div>
        </div>
    )
}

export default Page




