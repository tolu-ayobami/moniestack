"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'react-toastify'
import { useRouter } from "next/navigation";

export const repaymentSchema = z
    .object({
        option: z.enum(["45000", "25000", "other"], {
            message: "Please select a repayment option",
        }),
        otherAmount: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.option === "other") {
            if (!data.otherAmount) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Amount is required",
                    path: ["otherAmount"],
                });
                return;
            }

            const num = Number(data.otherAmount);
            if (isNaN(num) || num < 1000) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Enter a valid amount (min ₦1,000)",
                    path: ["otherAmount"],
                });
            }
        }
    });


type RepaymentSchema = z.infer<typeof repaymentSchema>;


export const RepayModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
    isOpen,
    onClose,
}) => {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        clearErrors,
        formState: { errors },
    } = useForm<RepaymentSchema>({
        resolver: zodResolver(repaymentSchema),
    });

    const selected = watch("option");

    useEffect(() => {
        if (selected !== "other") {
            clearErrors("otherAmount");
        }
    }, [selected, clearErrors]);

    {/* async function repayLoan(amount: number) {
        const response = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount }),
        });

        if (!response.ok) {
            throw new Error("Failed to create repayment");
        }

        return response.json();
    }


    const mutation = useMutation({
        mutationFn: repayLoan,
        onSuccess: (data) => {
            toast.success("Repayment initialized!");
            localStorage.setItem("currentRepayment", JSON.stringify(data));
            onClose();
            router.push("dashboard/loans/payment-options")
        },
        onError: (error: any) => {
            toast.error(error.message || "Something went wrong");
        },
    });*/}

    const onSubmit = (data: RepaymentSchema) => {
        const amount =
            data.option === "other" ? Number(data.otherAmount) : Number(data.option);

        const repaymentId = "12345";

        localStorage.setItem("currentRepayment", JSON.stringify({ amount, repaymentId }));

        console.log(amount)
        router.push("/dashboard/loans/payment-options")

        //mutation.mutate(amount);
    };

    if (!isOpen) return null;
    return (
        <div onClick={onClose} className="fixed inset-0 flex items-end justify-center z-50 backdrop-blur-sm px-1">
            <div className="bg-white w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">


                <div className="flex justify-center mb-6">
                    <div className="w-16 h-1 bg-gray-300 rounded-full" />
                </div>

                <h2 className="text-lg font-semibold text-center text-[#2A2D7C]">
                    Repayment
                </h2>
                <p className="text-center text-[#0D1227] font-poppins">
                    Select payment to make
                </p>


                <form onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto mt-6">


                    <div className="flex flex-col gap-4">
                        <label className="flex items-center gap-3  bg-[#F4F4F8]  p-3 rounded-lg">
                            <input type="radio" value="45000" {...register("option")} className="accent-[#0D1227]" />
                            <span className="text-[#0D1227] font-poppins">₦45,000</span>
                        </label>

                        <label className="flex items-center gap-3 bg-[#F4F4F8] p-3 rounded-lg">
                            <input type="radio" value="25000" {...register("option")} className="accent-[#0D1227]" />
                            <span className="text-[#0D1227] font-poppins">₦25,000</span>
                        </label>

                        <label className="flex flex-col gap-2 bg-[#F4F4F8]  p-3 rounded-lg">
                            <div className="flex items-center gap-3">
                                <input type="radio" value="other" {...register("option")} className="accent-[#0D1227]" />
                                <span className="text-[#0D1227] font-poppins">Other Amount</span>
                            </div>
                        </label>

                        {selected === "other" && (
                            <input
                                type="number"
                                placeholder="Enter amount"
                                {...register("otherAmount")}
                                className="border outline-none text-black rounded-lg p-2 mt-1"
                            />
                        )}

                        {errors.option && (
                            <p className="text-sm text-red-500 mt-1">{errors.option.message}</p>
                        )}


                        {errors.otherAmount && (
                            <p className="text-sm text-red-500">
                                {errors.otherAmount.message}
                            </p>
                        )}

                    </div>


                    <button
                        type="submit"
                        //disabled={mutation.isPending}
                        className="bg-[#0D1227] text-white w-full py-3 rounded-lg mt-6 flex justify-center items-center disabled:opacity-50"
                    >
                        {/* {mutation.isPending ? "Processing..." : "Pay Now"}*/}
                        continue
                    </button>
                </form>
            </div>
        </div>
    );
};
