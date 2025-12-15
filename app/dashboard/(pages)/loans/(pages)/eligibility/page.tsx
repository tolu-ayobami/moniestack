"use client";
import React from "react";
import { useForm, } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify'
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import RHFListbox from "@/components/RhflistBox";


const loanAmounts = [2000, 3000, 4000, 5000, 7000, 10000, 20000, 30000];


const loanSchema = z.object({
  loanAmount: z.number().min(5000, { message: "Minimum eligible amount is ₦5,000" }),
});

type LoanFormData = z.infer<typeof loanSchema>;


export default function LoanEligibilityPage() {

  const router = useRouter();

  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => setHydrated(true), []);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoanFormData>({
    resolver: zodResolver(loanSchema),
    mode: "onChange",
    defaultValues: { loanAmount: 0 },
  });

  const watchAmount = watch("loanAmount");

  const onSubmit = async (data: LoanFormData) => {
    console.log("Amount selected:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast.success("successfull")
    router.push("/dashboard/loans/loan-amount");
  };

  return (
    <div className="pt-4">
       <HeaderWithBack
        title="Eligibility"
        subtitle="Confirm your loan eligibility"
      />
  
    <div className="px-4 pb-6 ">
    
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-6">
        <div className="flex flex-col gap-1">

          {hydrated && (
            <RHFListbox
              control={control}
              name="loanAmount"
              label="Salary (monthly)"
              placeholder="Select"
              options={loanAmounts}
              
            />
          )}

          {errors.loanAmount && (
            <span className="text-[#BB8211] p-3 bg-[#FFF9F0] border border-[#FFBE3E] text-sm font-poppins flex items-center gap-2">
              <img src="/icons/Group (1).png" width={18} />
              {errors.loanAmount.message}
            </span>
          )}

          {hydrated && !errors.loanAmount && watchAmount >= 5000 && (
            <span className="text-green-600 rounded-lg mt-2 bg-[#F7FFF2] p-3 flex gap-2 border border-[#91D75B] text-sm font-poppins">
              <img src="/icons/vector.png" width={25} />
              You are eligible for loan collection
            </span>
          )}
        </div>

        <PrimaryButton type="submit" loading={isSubmitting}>
          Continue
        </PrimaryButton>

      </form>
    </div>
    </div>
  );
}
