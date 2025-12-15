"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SuccessModal } from "@/components/modals/successmodal";

 const withdrawSchema = z.object({
  amount: z
    .number({ message: "Amount must be a number" })
    .min(1000, "Minimum withdrawal is ₦1,000"),
});

type WithdrawFormData = z.infer<typeof withdrawSchema>;

type WithdrawFormProps = {
  savingsType: string;
  savingsId: string;
};

export default function WithdrawForm({
  savingsType,
  savingsId,
}: WithdrawFormProps) {
  const router = useRouter();
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [fee, setFee] = useState<number>(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<WithdrawFormData>({
    resolver: zodResolver(withdrawSchema),
    mode: "onChange",
  });

  const amount = watch("amount");

  /**
   * 🔹 Optional: preview withdrawal fee / penalty
   * Backend decides if there is a penalty (Monie Lock)
   */
  useEffect(() => {
    if (!amount) return;

    const preview = async () => {
      const res = await fetch("/api/savings/withdraw-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          savingsType,
          savingsId,
          amount,
        }),
      });

      const data = await res.json();
      setFee(data.fee ?? 0);
    };

    preview();
  }, [amount, savingsType, savingsId]);

  const onSubmit = async (data: WithdrawFormData) => {
    await fetch("/api/savings/withdraw", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        savingsType,
        savingsId,
        ...data,
      }),
    });

    setIsSuccessOpen(true);
  };

  return (
    <div className="px-4 pb-6 pt-8">
      <HeaderWithBack
        title={savingsType.replace("-", " ").toUpperCase()}
        subtitle="Withdraw funds"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">
        {/* Amount */}
        <div className="flex flex-col space-y-1">
          <label className="text-sm text-gray-700 font-poppins">
            Amount to withdraw
          </label>

          <input
            type="text"
            {...register("amount", {
              setValueAs: (v) =>
                v === "" || isNaN(Number(v)) ? undefined : Number(v),
            })}
            placeholder="00.00"
            className="w-full rounded-lg border border-gray-150 px-3 py-3 text-sm outline-none"
          />

          {errors.amount && (
            <span className="text-red-500 text-sm">
              {errors.amount.message}
            </span>
          )}
        </div>

        {/* Info box */}
        <div className="flex justify-between bg-[#E9EFF6] p-2 rounded-lg px-3">
          <div className="flex gap-3 items-center">
            <Image src="/icons/info 1.svg" alt="info" width={15} height={15} />
            <p className="text-sm text-[#2A2D7C]">
              Withdrawal fee:{" "}
              <span className="font-semibold">
                ₦{fee.toLocaleString()}
              </span>
            </p>
          </div>
        </div>

        <PrimaryButton type="submit" loading={isSubmitting}>
          Continue
        </PrimaryButton>
      </form>

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => {
          setIsSuccessOpen(false);
          router.push(`/dashboard/savings/${savingsType}/${savingsId}`);
        }}
        title="Withdrawal Successful"
        message="Your withdrawal has been processed successfully."
        actionLabel="Back"
        actionHref={`/dashboard/savings/${savingsType}/${savingsId}`}
        iconSrc="/icons/success.svg"
      />
    </div>
  );
}
