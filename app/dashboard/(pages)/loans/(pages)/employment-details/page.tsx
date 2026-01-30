"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from 'react-toastify'
import RHFListbox from "@/components/RhflistBox";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import HeaderWithBack from "@/components/HeaderwithBack";
import { personalInfoSchema, FormData } from "@/components/loans/Schemas";
import TextInput from "@/features/(auth)/components/TextInput";
import DateInput from "@/components/Datepicker";

const organizations = ["FIRS Alausa", "LASG", "UBA HQ"];

const Page = () => {

    const [hydrated, setHydrated] = React.useState(false);

    React.useEffect(() => {
        setHydrated(true);
    }, []);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting, isValid },
    } = useForm<FormData>({
        resolver: zodResolver(personalInfoSchema),
        defaultValues: { organization: "" },
        mode: "onChange",
    });

    const onSubmit = async (data: FormData) => {
        console.log("Form submitted", data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        toast.success("successfull")
        router.push("/dashboard/loans/eligibility")

    };

    const router = useRouter()
    return (
        <div className="">
            <HeaderWithBack
                title="Employment Details"
                subtitle="Fill the details below to apply for loan"
            />
            <div className='px-4 pb-6'>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-6">

                    <RHFListbox
                        control={control}
                        name="organization"
                        label="Name of Organization"
                        placeholder="Select organization"
                        options={organizations}
                        errors={errors}
                    />

                    <TextInput
                        label="Name of Employer"
                        placeholder="Tolu Ayobami"
                        error={errors.employerName}
                        register={register("employerName")}
                    />

                    <div className="w-full flex justify-between gap-3">


                        <div className="w-1/2 min-w-0">
                            <DateInput
                                name="startDate"
                                label="Start Date"
                                control={control}
                                error={errors.startDate}
                            />
                        </div>

                        <div className="w-1/2 min-w-0">
                            <DateInput
                                name="endDate"
                                label="End Date"
                                control={control}
                                error={errors.endDate}
                            />
                        </div>

                    </div>

                    <TextInput
                        label="Position Held"
                        placeholder="Manager"
                        error={errors.positionHeld}
                        register={register("positionHeld")}
                    />

                    <TextInput
                        label="Industry"
                        placeholder="Healthcare"
                        error={errors.industry}
                        register={register("industry")}
                    />

                    <div className="mt-20">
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