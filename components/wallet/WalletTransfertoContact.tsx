"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";

const contactSchema = z.object({
    amount: z
        .number({ message: "Amount is required" })
        .min(1, "Amount must be at least ₦1"),
    contact: z.string().min(1, "Please enter a contact"),
});

type ContactFormData = z.infer<typeof contactSchema>;

type SendToContactFormProps = {
    contacts?: { label: string; value: string }[];
    onSubmit: (data: ContactFormData) => void;
    title?: string;
    subtitle?: string;
    buttonText?: string;
    loading?: boolean;
};

export default function SendToContactForm({
    contacts = [],
    onSubmit,
    title = "Send Money",
    subtitle = "Enter amount and contact",
    loading = false,
}: SendToContactFormProps) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        mode: "onChange",
        defaultValues: {
            amount: undefined,
            contact: "",
        },
    });

    const submit = (data: ContactFormData) => {
        onSubmit(data);
    };

    return (
        <div className="">

            <HeaderWithBack title={title} subtitle={subtitle} />

            <form
                onSubmit={handleSubmit(submit)}
                className="w-full max-w-md space-y-6 mt-10 px-4 "
            >


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Amount
                    </label>
                    <input
                        type="number"
                        {...register("amount", { valueAsNumber: true })}
                        placeholder="₦0.00"
                        className="w-full rounded-lg bg-card border border-border px-3 py-3 text-sm outline-none focus:ring-0"
                    />
                    {errors.amount && (
                        <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
                    )}
                </div>


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Contact
                    </label>
                    <input
                        type="text"
                        {...register("contact")}
                        placeholder="Enter contact"
                        className="w-full rounded-lg bg-card border border-border px-3 py-3 text-sm outline-none focus:ring-0"
                    />
                    {errors.contact && (
                        <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>
                    )}
                </div>

                <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
                    <PrimaryButton type="submit" loading={isSubmitting}>
                        Continue
                    </PrimaryButton>
                </div>
            </form>
        </div>
    );
}
