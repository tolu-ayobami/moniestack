"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "react-toastify";
import HeaderWithBack from "@/components/HeaderwithBack";
import { ShieldCheck } from "lucide-react";

const ninSchema = z.object({
  nin: z
    .string()
    .min(1, "NIN is required")
    .regex(/^\d+$/, "NIN must contain only numbers")
    .length(11, "NIN must be exactly 11 digits"),
});

type NINFormData = z.infer<typeof ninSchema>;

export default function NINPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<NINFormData>({
    resolver: zodResolver(ninSchema),
    mode: "onChange",
  });

  const ninValue = watch("nin") ?? "";

  const onSubmit = async (data: NINFormData) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/kyc/verify-nin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nin: data.nin }),
      });

      if (!response.ok) throw new Error("Verification failed");

      toast.success("NIN Verified");
      router.push("/dashboard/more/kyc/bvn");
    } catch (error) {
      toast.error("Failed to verify NIN. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderWithBack title="NIN Verification" subtitle="" />

      <div className="flex flex-col flex-1 px-5 pt-6 pb-10">

        {/* Icon + Description */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <ShieldCheck size={32} className="text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-1">
            Enter Your NIN
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            Your National Identification Number (NIN) is an 11-digit number found on your National ID card or NIMC slip.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
          <div className="flex flex-col gap-1 mb-2">
            <label className="text-sm font-medium text-foreground">
              NIN <span className="text-red-500">*</span>
            </label>

            <div className={`flex items-center w-full border rounded-xl bg-card transition-all ${errors.nin
                ? "border-red-500"
                : "border-border focus-within:border-primary"
              }`}>
              <input
                {...register("nin")}
                type="text"
                inputMode="numeric"
                maxLength={11}
                disabled={isLoading}
                placeholder="Enter 11-digit NIN"
                className="flex-1 px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none disabled:cursor-not-allowed"
              />
              {/* Character counter */}
              <span className="pr-4 text-xs text-muted-foreground tabular-nums">
                {ninValue.length}/11
              </span>
            </div>

            {errors.nin ? (
              <p className="text-red-500 text-xs mt-1">{errors.nin.message}</p>
            ) : (
              <p className="text-muted-foreground text-xs mt-1">
                Enter the 11-digit number on your NIMC ID card
              </p>
            )}
          </div>

          {/* Info box */}
          <div className="mt-4 bg-primary/5 border border-primary/10 rounded-xl p-4">
            <p className="text-xs text-muted-foreground leading-relaxed">
              🔒 Your NIN is encrypted and securely stored. We only use it to verify your identity in compliance with CBN regulations.
            </p>
          </div>

          {/* Submit Button - pinned to bottom */}
          <div className="mt-auto pt-6">
            <button
              type="submit"
              disabled={isLoading || ninValue.length !== 11}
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