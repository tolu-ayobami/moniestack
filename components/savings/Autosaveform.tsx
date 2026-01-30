"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWithBack from "@/components/HeaderwithBack";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import { SuccessModal } from "@/components/modals/successmodal";
import RHFListbox from "@/components/RhflistBox";
import Image from "next/image";
import PaymentSelectModal from "../modals/FundModal";

const schema = z.object({
  amount: z.union([z.number({ message: "Amount must be a number" }).min(5000, "Minimum amount is ₦5,000").max(1000000, "Maximum amount is ₦1,000,000"), z.nan()])
    .refine((val) => !isNaN(val) && val >= 5000, "Minimum amount is ₦5,000"),

  duration: z.string().min(1, "Please select a duration"),
});

type AutoSaveFormData = z.infer<typeof schema>;

type Props = {
  savingsType: string;
  savingsId?: string;
};

export default function AutoSaveForm({ savingsType, savingsId }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const [isOpen, setIsOpen] = useState(false)

  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => setHydrated(true), []);


  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AutoSaveFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      duration: "",
    },

    mode: "onChange",
  });

  const onSubmit = async (data: AutoSaveFormData) => {
    await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        savingsType,
        savingsId,
      }),
    });
    setIsOpen(true)

    setOpen(false);
  };

  return (

    <div className="">
      <HeaderWithBack
        title="Auto Save"
        subtitle="Set up automatic savings"
      />

      <div className="px-4 pb-6 pt-4">

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">

          <div>
            <label className="text-sm">Amount to save</label>
            <input
              {...register("amount", {
                valueAsNumber: true,
              })}
              className="w-full rounded-lg border px-3 py-3"
              placeholder="₦0.00"
            />
            {errors.amount && <p className="text-red-500">{errors.amount.message}</p>}
          </div>

          <div className="flex justify-between bg-[#E9EFF6] p-1 rounded-lg mt-2 px-3">
            <div className="flex gap-3">
              <Image src="/icons/info 1.svg" alt="ticket" width={15} height={15} />
              <p className="text-sm text-[#2A2D7C]">
                You will earn <span className="font-poppins font-semibold">₦ 0.00</span> daily
              </p>
            </div>
          </div>

          {hydrated && (<RHFListbox
            control={control}
            name="duration"
            label="Duration"
            placeholder="Choose duration"
            options={["1 Month", "3 Months", "6 Months", "12 Months"]}
            errors={errors}
          />
          )}

          <div className="fixed ixed bottom-10 left-0 right-0 p-4">
            <PrimaryButton type="submit" loading={isSubmitting}>
              Continue
            </PrimaryButton>
          </div>
        </form>

        <PaymentSelectModal isOpen={isOpen} onClose={() => setIsOpen(false)} />

        <SuccessModal
          isOpen={open}
          onClose={() => {
            setOpen(false);
            router.push(`/dashboard/savings/${savingsType}`);
          }}
          title="Auto Save Created"
          message="Your auto save has been set successfully"
          actionLabel="Done"
          actionHref={`/dashboard/savings/${savingsType}`}
        />
      </div>
    </div>
  );
}
