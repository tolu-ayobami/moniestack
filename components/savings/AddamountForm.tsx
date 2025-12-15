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

const schema = z.object({
  amount: z
    .number({ message: "Amount must be a number" })
    .min(5000, "Minimum eligible amount is ₦5,000")
    .max(1000000, "Maximum amount is ₦1,000,000"),
});

type FormData = z.infer<typeof schema>;

type Props = {
  savingsType: string;
  savingsId: string;
};

export default function AddSavingsForm({ savingsType, savingsId }: Props) {
  const router = useRouter();
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [dailyEarning, setDailyEarning] = useState<number>(0);
console.log({ savingsType, savingsId });
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const amount = watch("amount");

  // 🔹 Preview interest
  useEffect(() => {
    if (!amount) return;

    const preview = async () => {
      const res = await fetch("/api/savings/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          savingsType,
          savingsId,
          amount,
        }),
      });

      const data = await res.json();
      setDailyEarning(data.dailyEarning ?? 0);
    };

    preview();
  }, [amount, savingsType, savingsId]);

  const onSubmit = async (data: FormData) => {
    await fetch("/api/savings/add", {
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
        subtitle="Input saving amount"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4 mt-4">
        <div>
          <label className="text-sm text-gray-700">Amount to save</label>
          <input
            type="text"
            {...register("amount", {
              setValueAs: (v) =>
                v === "" || isNaN(Number(v)) ? undefined : Number(v),
            })}
            className="w-full rounded-lg border px-3 py-3 text-sm"
          />
          {errors.amount && (
            <span className="text-red-500 text-sm">{errors.amount.message}</span>
          )}
        </div>

         <div className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-2 px-3">
                  <div className="flex gap-3">
                    <Image src="/icons/info 1.svg" alt="ticket" width={15} height={15} />
                    <p className="text-sm text-[#2A2D7C]">
                      You will earn <span className="font-poppins font-semibold"> ₦{dailyEarning.toLocaleString()}</span> daily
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
        title="Savings Updated"
        message="Your savings has been updated successfully."
        actionLabel="Back"
        actionHref={`/dashboard/savings/${savingsType}/${savingsId}`}
        iconSrc="/icons/success.svg"
      />
    </div>
  );
}
