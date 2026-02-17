"use client";

import { useParams, useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import { billCategories, dataPlansByProvider } from "@/utils/bills";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import PhoneInputField from "@/features/(auth)/components/PhoneInput";
import VerifyPinDrawer from "@/app/dashboard/(pages)/input-pin/page";
import { SuccessModal } from "@/components/modals/successmodal";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";

const schema = z
  .object({
    phoneNumber: z.string().min(11, "Enter a valid phone number"),
    billType: z.enum(["Airtime", "Data"]),
    amount: z.string().min(1, "Amount is required"),
    dataPlanId: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.billType === "Data" && !values.dataPlanId) {
      ctx.addIssue({
        path: ["dataPlanId"],
        message: "Please select a data plan",
        code: z.ZodIssueCode.custom,
      });
    }
  });

type FormValues = z.infer<typeof schema>;

export default function DataAirtimeFormPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] =
    useState<"daily" | "weekly" | "monthly">("daily");

  const [showPin, setShowPin] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const onPinVerified = async (pin: string) => {
    setShowPin(false);

    // TODO: CALL SAVINGS API HERE
    //await new Promise((r) => setTimeout(r, 800));

    setShowSuccess(true);
  };

  const provider = billCategories.dataAirtime.find(p => p.id === id);
  if (!provider) return null;

  const plans = useMemo(
    () => dataPlansByProvider[provider.id] || [],
    [provider.id]
  );

  const dailyPlans = plans.filter(p => p.validity.includes("1"));
  const weeklyPlans = plans.filter(p => p.validity.includes("7"));
  const monthlyPlans = plans.filter(p => p.validity.includes("30"));

  const displayedPlans =
    activeTab === "daily"
      ? dailyPlans
      : activeTab === "weekly"
        ? weeklyPlans
        : monthlyPlans;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      phoneNumber: "",
      billType: "Airtime",
      amount: "",
    },
  });

  const billType = watch("billType");
  const selectedPlanId = watch("dataPlanId");

  const onSubmit = async (data: FormValues) => {
    setLoading(true);

    const payload = {
      providerId: provider.id,
      category: "DATA_AIRTIME",
      phoneNumber: data.phoneNumber,
      amount: data.amount,
      billType: data.billType,
      ...(data.billType === "Data" && {
        dataPlanId: data.dataPlanId,
      }),
    };

    console.log("API PAYLOAD ", payload);
    await new Promise((r) => setTimeout(r, 800));
    // Next step = PIN screen
    setShowPin(true);

    setLoading(false);
  };

  return (
    <>
      <HeaderWithBack title={provider.name} subtitle="Data & Airtime" />

      <form onSubmit={handleSubmit(onSubmit)} className="px-4 mt-6 pb-32">
        {/* Provider */}
        <div className="mb-6 flex flex-col items-center justify-center bg-card w-24 h-24 rounded-xl shadow-sm">
          <Image src={provider.icon} alt={provider.name} width={45} height={45} />
          <span className="text-xs mt-2">{provider.name}</span>
        </div>

        {/* Phone */}
        <PhoneInputField
          value={watch("phoneNumber")}
          onChange={v => setValue("phoneNumber", v, { shouldValidate: true })}
          error={errors.phoneNumber}
        />

        {/* Bill Type */}
        <label className="text-xs text-foreground mt-4 block">Bill type</label>
        <select
          {...register("billType")}
          className="w-full border border-border bg-card py-3 px-3 rounded-lg"
          onChange={e => {
            setValue("billType", e.target.value as any);
            setValue("dataPlanId", undefined);
            setValue("amount", "");
          }}
        >
          <option value="Airtime">Airtime</option>
          <option value="Data">Data</option>
        </select>


        {/* DATA SECTION – Flutter style */}
        {billType === "Data" && (
          <div className="mt-4">
            {/* Tabs (Flutter TabBar look) */}
            <div className="flex border-b mb-3">
              {["Daily", "Weekly", "Monthly"].map((tab) => {
                const key = tab.toLowerCase();
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(key as any)}
                    className={`flex-1 py-2 text-sm font-medium border-b-2 transition ${activeTab === key
                      ? "border-black text-black"
                      : "border-transparent text-gray-400"
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Plan list (Flutter ListView style) */}
            <div className="space-y-3">
              {displayedPlans.map((plan) => {
                const selected = selectedPlanId === plan.id;

                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => {
                      setValue("dataPlanId", plan.id, { shouldValidate: true });
                      setValue("amount", String(plan.price));
                    }}
                    className={`w-full text-left bg-white rounded-xl p-4 border transition ${selected
                      ? "border-black"
                      : "border-gray-300"
                      }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-sm">{plan.name}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {plan.validity}
                        </p>
                      </div>

                      <p className="font-semibold text-sm">
                        ₦{plan.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {errors.dataPlanId && (
              <p className="text-xs text-red-500 mt-2">
                {errors.dataPlanId.message}
              </p>
            )}
          </div>
        )}

        {/* Amount */}
        <label className="text-xs text-gray-500 mt-4 block">Amount</label>
        <input
          {...register("amount")}
          disabled={billType === "Data"}
          className="w-full  border border-border bg-card  py-3 px-3 rounded-lg disabled:bg-gray-100"
          placeholder="00.00"
        />

        {/* Submit */}
        <div className="fixed bottom-10 left-0 right-0 p-4">
          <PrimaryButton type="submit" loading={loading}>
            Continue
          </PrimaryButton>
        </div>
      </form >


      <VerifyPinDrawer
        isOpen={showPin}
        title="Confirm transaction"
        subtitle="Enter your PIN "
        onPinVerified={onPinVerified}
        onClose={() => setShowPin(false)}
      />

      <SuccessModal
        isOpen={showSuccess}
        title="Transaction Successful"
        message="Your Transaction is successfully"
        actionLabel="back"
        onClose={() => setShowSuccess(false)}
        actionurl="/dashboard/wallet"
      />
    </>
  );
}
