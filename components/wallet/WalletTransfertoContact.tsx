"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWithBack from "@/components/HeaderwithBack";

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
        <div className=" flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit(submit)}
                className="w-full max-w-md space-y-6"
            >
                <HeaderWithBack title={title} subtitle={subtitle} />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Amount
                    </label>
                    <input
                        type="number"
                        {...register("amount", { valueAsNumber: true })}
                        placeholder="₦0.00"
                        className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-0 border-gray-300"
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
                        className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-0 border-gray-300"
                    />
                    {errors.contact && (
                        <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading || isSubmitting}
                    className="fixed bottom-6 left-4 right-4 bg-black text-white py-3 rounded-lg disabled:opacity-50"
                >
                    {loading ? "Processing..." : "Send Money"}
                </button>
            </form>
        </div>
    );
}
