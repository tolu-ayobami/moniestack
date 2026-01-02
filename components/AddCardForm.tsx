"use client";

import React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import TextInput from "@/features/(auth)/components/TextInput";
import PasswordInput from "@/features/(auth)/components/PasswordInput";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { CardSchema, CardFormType } from "@/components/loans/Schemas";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'react-toastify'
import { useRouter } from "next/navigation";

type AddCardFormProps = {
    title?: string;
    subtitle?: string;
    loading?: boolean;
    onSubmit: (data: CardFormType) => void | Promise<void>;
};


export default function AddCardForm({
    title = "New Card",
    subtitle = "Fill the details below",
    loading = false,
    onSubmit,
}: AddCardFormProps) {

    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid, isSubmitting },
    } = useForm<CardFormType>({
        resolver: zodResolver(CardSchema),
        mode: "onChange",
    });

    {/*const mutation = useMutation({
      mutationFn: async (data: CardFormType) => {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
  
        if (!res.ok) throw new Error("Failed to save card");
        return res.json();
      },
      onSuccess: () => {
        router.push("/dashboard/loans/payment-options");
      },
    });*/}


    const submit = async (data: CardFormType) => {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log(data)
        toast.success("successfull")
        onSubmit(data)
        //mutation.mutate(data);
    }

    return (
        <div className="">
            <HeaderWithBack title={title} subtitle={subtitle} />

            <div className="px-4 pb-6 pt-4">
                <form onSubmit={handleSubmit(submit)} className="space-y-6 mt-4">
                    <TextInput
                        label="Card Number"
                        placeholder="0000 0000 0000 0000"
                        error={errors.cardNumber}
                        register={register("cardNumber")}
                    />

                    <div className="flex w-full gap-3">
                        <TextInput
                            label="MM/YY"
                            placeholder="MM/YY"
                            error={errors.expiry}
                            register={register("expiry")}
                        />

                        <PasswordInput
                            label="CVV"
                            register={register("cvv")}
                            error={errors.cvv}
                        />
                    </div>

                    <div className="border border-[#2A2D7C] p-4 rounded-lg bg-[#EAF6FC]">
                        <div className="flex items-center gap-2 mb-1">
                            <Image src="/icons/info 1.svg" alt="info" width={20} height={20} />
                            <h2 className="text-sm font-semibold text-[#2A2D7C]">
                                Important Notice
                            </h2>
                        </div>

                        <p className="text-[12px] text-[#2A2D7C] leading-5">
                            Your card details are securely processed and encrypted. Make sure
                            the information you provide is accurate.
                        </p>
                    </div>

                    <PrimaryButton type="submit" loading={loading || isSubmitting}>
                        Continue
                    </PrimaryButton>
                </form>
            </div>
        </div>
    );
}
