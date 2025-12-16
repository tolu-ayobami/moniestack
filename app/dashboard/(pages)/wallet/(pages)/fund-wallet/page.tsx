"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import PaymentSelectModal from "@/components/wallet/modals/FundModal";
import { useState } from "react";

const schema = z.object({
    amount: z
        .number({ message: "Amount must be a number" })
        .min(5000, "Minimum eligible amount is ₦5,000")
        .max(1000000, "Maximum amount is ₦1,000,000"),
});

type FormData = z.infer<typeof schema>;

export default function AddSavingsForm() {
    const router = useRouter();

    const [isOpen, setIsOpen] = useState(false)

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange",
    });


    const onSubmit = async (data: FormData) => {
        await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({

                ...data,
            }),
        });

        setIsOpen(true)
    };

    return (
        <div className="">
            
             <HeaderWithBack
                title="Fund Wallet"
                subtitle="Input Fund amount"
            />
        <div className="px-4 pb-6 pt-8">
           
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">
                
                <div>
                    <label className="text-sm text-gray-700">Amount to fund</label>
                    <input
                        type="text"
                        placeholder="00.00"
                        {...register("amount", {
                            setValueAs: (v) =>
                                v === "" || isNaN(Number(v)) ? undefined : Number(v),
                        })}
                        className="w-full rounded-lg border px-3 py-3 text-sm"
                    />
                    {errors.amount && (
                        <span className="text-red-500 text-sm">{errors.amount.message}</span>
                    )}
                </div>

                <PrimaryButton loading={isSubmitting} type="submit">
                    Continue
                </PrimaryButton>

            </form>
            <PaymentSelectModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>
        </div>
    );
}
