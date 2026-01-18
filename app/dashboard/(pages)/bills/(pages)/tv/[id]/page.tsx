"use client";

import { useParams, useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import { billCategories } from "@/utils/bills";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    smartCardNumber: z.string().min(1, "Smart card number is required"),
    billType: z.string().min(1, "Package is required"),
    amount: z.string().min(1, "Amount is required"),
});

type FormValues = z.infer<typeof schema>;

export default function TvFormPage() {
    const { id } = useParams();
    
    const router = useRouter();

    const provider = billCategories.tv.find(item => item.id === id);
    if (!provider) return null;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
    });

    const onSubmit = (data: FormValues) => {
        const payload = {
            providerId: provider.id,
            category: "TV",
            ...data,
        };
        console.log(payload);
        router.push('/dashboard/input-pin');
        // send payload to API
    };

    return (
        <>
            <HeaderWithBack title={provider.name} subtitle="Tv" />

            <form onSubmit={handleSubmit(onSubmit)} className="px-4 pb-24">
                <p>Tv</p>

                <button className="mb-10 mt-4 flex flex-col items-center justify-center bg-white w-24 h-24 rounded-xl shadow-sm">
                    <Image src={provider.icon} alt={provider.name} width={50} height={50} />
                    <span className="text-xs mt-2">{provider.name}</span>
                </button>

                <label className="text-xs text-gray-500">Smart card number</label>
                <input {...register("smartCardNumber")} className="w-full border py-3  outline-none px-3" placeholder="12345678987" />
                {errors.smartCardNumber && (
                    <p className="text-xs text-red-500 mb-6">{errors.smartCardNumber.message}</p>
                )}


                <label className="text-xs text-gray-500">Bill type</label>
                <select {...register("billType")} className="w-full border bg-white py-3 mb-6 outline-none px-3">
                    <option value="DSTV Compact">DSTV Compact</option>
                    <option value="DSTV Compact + HDPVR/XtraView">
                        DSTV Compact + HDPVR/XtraView
                    </option>
                </select>
                {errors.billType && (
                    <p className="text-xs text-red-500">{errors.billType.message}</p>
                )}


                <label className="text-xs text-gray-500">Amount</label>
                <input {...register("amount")} className="w-full border py-3 outline-none px-3" placeholder="00.00" />
                {errors.amount && (
                    <p className="text-xs text-red-500">{errors.amount.message}</p>
                )}


                <button type="submit" disabled={isSubmitting} className="fixed bottom-6 left-4 right-4 bg-black text-white py-3 rounded-lg">
                    {isSubmitting ? "Processing..." : "Continue"}
                </button>
            </form>
        </>
    );
}
