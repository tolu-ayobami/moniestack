"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "react-toastify";
import HeaderWithBack from "@/components/HeaderwithBack";

// Zod validation schema for BVN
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
    formState: { errors },
  } = useForm<BVNFormData>({
    resolver: zodResolver(bvnSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: BVNFormData) => {
    try {
      setIsLoading(true);

      // Simulating API call as seen in your Flutter code (2-second delay)
      // Replace with your actual BVN verification endpoint
      const response = await fetch("/api/kyc/verify-bvn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bvn: data.bvn }),
      });

      if (!response.ok) {
        throw new Error("BVN Verification failed");
      }

      toast.success("BVN Verified");

      // Navigate to Face Verification (matches your Flutter logic)
      router.push("/dashboard/more/kyc/verification");
    } catch (error) {
      toast.error("Failed to verify BVN. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="min-h-screen flex flex-col pt-3">
      <HeaderWithBack title="Verify Your BVN" subtitle="" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex-1 flex flex-col px-4 py-4"
      >
        <div className="flex-1">
          <label className="text-sm text-foreground mb-2 block">BVN</label>

          <input
            {...register("bvn")}
            type="text"
            inputMode="numeric"
            maxLength={11}
            disabled={isLoading}
            placeholder="Input BVN"
            className={`w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1227] transition-all ${errors.bvn
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300"
              } ${isLoading ? "bg-gray-100 cursor-not-allowed" : "bg-card"}`}
          />

          {errors.bvn && (
            <p className="text-red-500 text-xs mt-1">{errors.bvn.message}</p>
          )}
        </div>

        {/* Buttons at bottom */}
        <div className="flex gap-4 pb-20 flex-wrap">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="flex-1 py-4 border border-border bg-card rounded-lg text-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-4 bg-[#07187A] text-foreground rounded-lg font-medium disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-[#1a1f3a] transition-colors flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Continue"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}