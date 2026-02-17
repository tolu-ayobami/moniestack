"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "react-toastify";
import HeaderWithBack from "@/components/HeaderwithBack";
import { CreditCard } from "lucide-react";

const bvnSchema = z.object({
  bvn: z
    .string()
    .min(1, "BVN is required")
    .regex(/^\d+$/, "BVN must contain only numbers")
    .length(11, "BVN must be exactly 11 digits"),
});

type BVNFormData = z.infer<typeof bvnSchema>;

export default function BVNPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BVNFormData>({
    resolver: zodResolver(bvnSchema),
    mode: "onChange",
  });

  const bvnValue = watch("bvn") ?? "";

  const onSubmit = async (data: BVNFormData) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/kyc/verify-bvn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bvn: data.bvn }),
      });

      if (!response.ok) throw new Error("BVN Verification failed");

      toast.success("BVN Verified");
      router.push("/dashboard/more/kyc/verification");
    } catch (error) {
      toast.error("Failed to verify BVN. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderWithBack title="BVN Verification" subtitle="" />

      <div className="flex flex-col flex-1 px-5 pt-6 pb-10">

        {/* Icon + Description */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <CreditCard size={32} className="text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-1">
            Enter Your BVN
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            Your Bank Verification Number (BVN) is an 11-digit number issued by the CBN. Dial *565*0# on your registered number to get it.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
          <div className="flex flex-col gap-1 mb-2">
            <label className="text-sm font-medium text-foreground">
              BVN <span className="text-red-500">*</span>
            </label>

            <div className={`flex items-center w-full border rounded-xl bg-card transition-all ${errors.bvn
                ? "border-red-500"
                : "border-border focus-within:border-primary"
              }`}>
              <input
                {...register("bvn")}
                type="text"
                inputMode="numeric"
                maxLength={11}
                disabled={isLoading}
                placeholder="Enter 11-digit BVN"
                className="flex-1 px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none disabled:cursor-not-allowed"
              />
              <span className="pr-4 text-xs text-muted-foreground tabular-nums">
                {bvnValue.length}/11
              </span>
            </div>

            {errors.bvn ? (
              <p className="text-red-500 text-xs mt-1">{errors.bvn.message}</p>
            ) : (
              <p className="text-muted-foreground text-xs mt-1">
                Dial *565*0# on your registered number to retrieve your BVN
              </p>
            )}
          </div>

          {/* Info box */}
          <div className="mt-4 bg-primary/5 border border-primary/10 rounded-xl p-4">
            <p className="text-xs text-muted-foreground leading-relaxed">
              🔒 Your BVN is encrypted and securely stored. We only use it to verify your identity in compliance with CBN regulations.
            </p>
          </div>

          {/* Submit Button */}
          <div className="mt-auto pt-6">
            <button
              type="submit"
              disabled={isLoading || bvnValue.length !== 11}
              className="w-full py-4 bg-[#07187A] text-white rounded-xl font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                "Continue"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}