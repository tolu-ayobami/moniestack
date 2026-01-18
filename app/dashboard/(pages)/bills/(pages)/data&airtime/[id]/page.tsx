"use client";

import { useParams, useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import { billCategories } from "@/utils/bills";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import PhoneInputField from "@/features/(auth)/components/PhoneInput";
const schema = z
    .object({
        phoneNumber: z.string().min(11, "Enter a valid phone number"),
        billType: z.enum(["Airtime", "Data"]),
        amount: z.string().min(2, "Amount is required"),
        dataPlan: z.string().optional(),
    })
    .superRefine((values, ctx) => {
        if (values.billType === "Data" && !values.dataPlan) {
            ctx.addIssue({
                path: ["dataPlan"],
                message: "Please select a data plan",
                code: z.ZodIssueCode.custom,
            });
        }
    });


type FormValues = z.infer<typeof schema>;

export default function DataAirtimeFormPage() {
    const { id } = useParams();

    const router = useRouter();

    const provider = billCategories.dataAirtime.find(item => item.id === id);
    if (!provider) return null;

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            phoneNumber: "",
            billType: "Airtime",
        },
    });

    const dataPlans = ["500MB", "1GB", "2GB", "5GB", "10GB"];

    const billType = watch("billType");

    const onSubmit = async (data: FormValues) => {
        setLoading(true);

        const payload = {
            providerId: provider.id,
            category: "DATA_AIRTIME",
            ...data,
        };

        console.log(payload);
        router.push('/dashboard/input-pin');

        // await api call

        setLoading(false);
    };

    return (
        <>
            <HeaderWithBack title={provider.name} subtitle="Data & Airtime" />

            <form onSubmit={handleSubmit(onSubmit)} className="px-4 mt-6">
                <p>Data/Airtime</p>

                <button className="mb-10 mt-4 flex flex-col items-center justify-center bg-white w-24 h-24 rounded-xl shadow-sm">
                    <Image src={provider.icon} alt={provider.name} width={50} height={50} />
                    <span className="text-xs mt-2">{provider.name}</span>
                </button>

                {/*<label className="text-xs text-gray-500">Phone number</label>
                <input {...register("phoneNumber")} className="w-full border py-3 outline-none px-3" placeholder="0907978754" />*/}

                <PhoneInputField
                    value={watch("phoneNumber")}
                    onChange={(v) => setValue("phoneNumber", v, { shouldValidate: true })}
                    error={errors.phoneNumber}
                />

                <label className="text-xs text-gray-500 mt-4 block">Bill type</label>
                <select
                    {...register("billType")}
                    className="w-full border bg-white py-3 outline-none px-3"
                >
                    <option value="Airtime">Airtime</option>
                    <option value="Data">Data</option>
                </select>

                {errors.billType && <p className="text-xs text-red-500">{errors.billType.message}</p>}

                {billType === "Data" && (
                    <div className="mt-2">
                        <label className="text-xs text-gray-500 block">Select Data Plan</label>
                        <select
                            {...register("dataPlan")}
                            className="w-full border bg-white py-3 outline-none px-3"
                        >
                            <option value="">Select plan</option>
                            {dataPlans.map((plan) => (
                                <option key={plan} value={plan}>
                                    {plan}
                                </option>
                            ))}
                        </select>
                        {errors.dataPlan && (
                            <p className="text-xs text-red-500">{errors.dataPlan.message}</p>
                        )}
                    </div>
                )}

                <label className="text-xs text-gray-500 mt-4 block">Amount</label>
                <input {...register("amount")} className="w-full border py-3 outline-none px-3" placeholder="00.00" />
                {errors.amount && <p className="text-xs text-red-500">{errors.amount.message}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="fixed bottom-6 left-4 right-4 bg-black text-white py-3 rounded-lg"
                >
                    {loading ? "Processing..." : "Continue"}
                </button>
            </form>
        </>
    );
}
