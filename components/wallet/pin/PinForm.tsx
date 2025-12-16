"use client";

import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SuccessModal } from "@/components/modals/successmodal";
import { useRouter } from "next/navigation";

const pinSchema = z.object({
  pin: z
    .string()
    .regex(/^\d{4}$/, "PIN must be exactly 4 digits"),
});

type PinFormData = z.infer<typeof pinSchema>;

type WalletPinProps = {
  title: string;
  description?: string;
  buttonText?: string;
  loading?: boolean;
  onSubmit: (pin: string) => void; 
};

export default function WalletPin({
  title,
  description,
  buttonText = "Continue",
  loading = false,
  onSubmit,
}: WalletPinProps) {
  const inputsRef = useRef<HTMLInputElement[]>([]);
const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormData>({
    resolver: zodResolver(pinSchema),
    defaultValues: { pin: "" },
    mode: "onChange",
  });

  const pin = watch("pin");

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const arr = pin.split("");
    arr[index] = value;

    const nextPin = arr.join("").slice(0, 4);
    setValue("pin", nextPin, { shouldValidate: true });

    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      
      const arr = pin.split("");
      
      if (arr[index]) {
        arr[index] = "";
        setValue("pin", arr.join(""), { shouldValidate: true });
      } 
      else if (index > 0) {
        arr[index - 1] = "";
        setValue("pin", arr.join(""), { shouldValidate: true });
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const submit = (data: PinFormData) => {
    onSubmit(data.pin); 

    setIsSuccessOpen(true);
  };

  const router = useRouter()

  return (
    <div className="fixed inset-0 flex items-center justify-center px-4 ">

      <form
        onSubmit={handleSubmit(submit)}
        className="w-full max-w-sm space-y-6"
      >
        <div className="text-center">
          <h2 className="text-lg font-semibold">{title}</h2>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>

        <div className="flex justify-center gap-4">
          {[0, 1, 2, 3].map((i) => (
            <input
              key={i}
              ref={(el) => {
                if (el) inputsRef.current[i] = el;
              }}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={pin[i] || ""}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="w-14 h-14 border-b-2 text-center bg-transparent text-2xl border-black outline-none focus:ring-0"

            />
          ))}
        </div>

        {errors.pin && (
          <p className="text-red-500 text-sm text-center">
            {errors.pin.message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || pin.length !== 4}
          className="w-full mt-8 bg-black text-white py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Processing..." : buttonText}
        </button>
      </form>
    </div>
  );
}