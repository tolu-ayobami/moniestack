"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify'
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import TextInput from "@/features/(auth)/components/TextInput";


const loanSchema = z.object({
  loanAmount: z.number().min(5000, { message: "Minimum eligible amount is ₦5,000" }),
});

type LoanFormData = z.infer<typeof loanSchema>;

export default function LoanEligibilityPage() {

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoanFormData>({
    resolver: zodResolver(loanSchema),
    mode: "onChange",
    // defaultValues: { loanAmount: 0 },
  });

  const watchAmount = watch("loanAmount");

  const onSubmit = async (data: LoanFormData) => {
    console.log("Amount selected:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("successfull")
    router.push("/dashboard/loans/loan-amount");
  };

  return (
    <div className="">
      <HeaderWithBack
        title="Eligibility"
        subtitle="Confirm your loan eligibility"
      />

      <div className="px-4 pb-6 ">

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1">

            <div className="flex flex-col gap-2">
              <TextInput
                label="Salary (monthly)"
                type="number"
                placeholder="Enter amount"
                register={register("loanAmount", { valueAsNumber: true })}
              />
            </div>

            {errors.loanAmount && (
              <span className="text-[#BB8211] p-3 bg-[#FFF9F0] border border-[#FFBE3E] text-sm font-poppins flex items-center gap-2">
                <img src="/icons/Group (1).png" width={18} />
                {errors.loanAmount.message}
              </span>
            )}

            {!errors.loanAmount && watchAmount >= 5000 && (
              <span className="text-green-600 rounded-lg mt-2 bg-[#F7FFF2] p-3 flex gap-2 border border-[#91D75B] text-sm font-poppins">
                <img src="/icons/Vector.png" width={25} />
                You are eligible for loan collection
              </span>
            )}
          </div>

          <div className="fixed bottom-10 left-0 right-0 p-4">
            <PrimaryButton type="submit" loading={isSubmitting}>
              Continue
            </PrimaryButton>
          </div>

        </form>
      </div>
    </div>
  );
}