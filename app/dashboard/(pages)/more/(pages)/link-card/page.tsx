"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import Otppage from "@/components/modals/OtpModal";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";


const cardSchema = z.object({
    cardNumber: z
        .string()
        .min(16, "Card number must be at least 16 digits")
        .regex(/^\d+$/, "Card number must contain only numbers"),

    expiryDate: z
        .string()
        .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry must be MM/YY"),

    cvv: z
        .string()
        .min(3, "CVV must be 3 or 4 digits")
        .max(4, "CVV must be 3 or 4 digits")
        .regex(/^\d+$/, "CVV must contain only numbers"),

    pin: z
        .string()
        .length(4, "PIN must be 4 digits")
        .regex(/^\d+$/, "PIN must contain only numbers"),
});

type CardFormValues = z.infer<typeof cardSchema>;

export default function PaymentMethodsPage() {
    const [showCvv, setShowCvv] = useState(false);
    const [showPin, setShowPin] = useState(false);
    const [otpOpen, setOtpOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isOtpModalOpen, setOtpModalOpen] = useState(false);


    const handleClose = () => setOtpModalOpen(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isValid },
    } = useForm<CardFormValues>({
        resolver: zodResolver(cardSchema),
        mode: "onChange",
    });

    const cardNumber = watch("cardNumber");
    const expiryDate = watch("expiryDate");
    const cvv = watch("cvv");

    const showExpiry = cardNumber?.length >= 16 && !errors.cardNumber;
    const showCvvField = showExpiry && expiryDate && !errors.expiryDate;
    const showPinField = showCvvField && cvv && !errors.cvv;

    const onSubmit = async (data: CardFormValues) => {
        setOtpModalOpen(true)
        {/*try {
            setLoading(true);
            

            const res = await fetch("/api/link-card", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Something went wrong");
            }

            setOtpOpen(true);
        } catch (error: any) {
            alert(error.message);
        } finally {
            setLoading(false);
        }*/}
    };

    return (
        <div className="min-h-screen bg-moniestack-gradient flex flex-col">
            {/* Header */}
            <HeaderWithBack title="Link card" subtitle="Lorem ipsum dolor acrt" />

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="px-5 space-y-4 mt-10"
            >
                {/* Card Number */}
                <div>
                    <label className="text-sm text-gray-600">Card number</label>
                    <input
                        {...register("cardNumber")}
                        className="w-full mt-1 p-3 rounded-lg bg-card border border-border outline-none"
                        placeholder="1234123412341234"
                    />
                    {errors.cardNumber && (
                        <p className="text-xs text-red-500 mt-1">
                            {errors.cardNumber.message}
                        </p>
                    )}
                </div>

                {/* Expiry */}
                {showExpiry && (
                    <div>
                        <label className="text-sm text-gray-600">Expiry date</label>
                        <input
                            {...register("expiryDate")}
                            className="w-full mt-1 p-3 rounded-lg bg-card  border border-border outline-none"
                            placeholder="03/29"
                        />
                        {errors.expiryDate && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.expiryDate.message}
                            </p>
                        )}
                    </div>
                )}

                {/* CVV */}
                {showCvvField && (
                    <div>
                        <label className="text-sm text-gray-600">CVV</label>
                        <div className="relative">
                            <input
                                type={showCvv ? "text" : "password"}
                                {...register("cvv")}
                                className="w-full mt-1 p-3 rounded-lg bg-card   border border-border outline-none pr-10"
                                placeholder="123"
                            />
                            <button
                                type="button"
                                onClick={() => setShowCvv(!showCvv)}
                                className="absolute right-3 top-4 text-gray-500"
                            >
                                {showCvv ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>
                        {errors.cvv && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.cvv.message}
                            </p>
                        )}
                    </div>
                )}

                {/* PIN */}
                {showPinField && (
                    <div>
                        <label className="text-sm text-gray-600">Card Pin</label>
                        <div className="relative">
                            <input
                                type={showPin ? "text" : "password"}
                                {...register("pin")}
                                className="w-full mt-1 p-3 rounded-lg bg-card   border border-borderoutline-none pr-10"
                                placeholder="1234"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPin(!showPin)}
                                className="absolute right-3 top-4 text-gray-500"
                            >
                                {showPin ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>
                        {errors.pin && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.pin.message}
                            </p>
                        )}
                    </div>
                )}

                {/* Button */}

                  <div className="fixed  flex gap-3 bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
                    <PrimaryButton type="submit" loading={loading} className="w-full">
                        Verify card
                    </PrimaryButton>

                </div>

            </form>

            <Otppage
                isOpen={isOtpModalOpen}
                onClose={handleClose}
                email="tolu@gmail.com"
                otpReference="1234"
                type="signup"
            />
        </div>
    );
}
