"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import HeaderWithBack from "@/components/HeaderwithBack";
import { MapPin } from "lucide-react";

const addressSchema = z.object({
  houseNo: z.string().min(1, "House number required"),
  street: z.string().min(1, "Street required"),
  state: z.string().min(1, "State required"),
  lga: z.string().min(1, "L.G.A required"),
  zipCode: z
    .string()
    .min(1, "ZIP code required")
    .regex(/^\d{5,6}$/, "Enter a valid 5 or 6 digit ZIP"),
});

type AddressFormData = z.infer<typeof addressSchema>;

// Reusable input field component
function InputField({
  label,
  placeholder,
  error,
  inputMode,
  registration,
  disabled,
}: {
  label: string;
  placeholder: string;
  error?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  registration: object;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-foreground">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className={`flex items-center w-full border rounded-xl bg-card transition-all ${error
          ? "border-red-500"
          : "border-border focus-within:border-primary"
        }`}>
        <input
          {...registration}
          inputMode={inputMode}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none disabled:cursor-not-allowed"
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-0.5">{error}</p>
      )}
    </div>
  );
}

export default function ProofOfAddressPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: AddressFormData) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/kyc/proof-of-address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          house_no: data.houseNo,
          street: data.street,
          state: data.state,
          lga: data.lga,
          zip_code: data.zipCode,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");

      toast.success("Address submitted successfully!");
      router.back();
    } catch (error) {
      toast.error("Error submitting address. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderWithBack title="Proof of Address" subtitle="" />

      <div className="flex flex-col flex-1 px-5 pt-6 pb-10">

        {/* Icon + Description */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <MapPin size={32} className="text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-1">
            Your Residential Address
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            Please provide your current residential address. Make sure it matches your utility bill or bank statement.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
          <div className="flex flex-col gap-4 mb-2">

            {/* House No + Street side by side */}
            <div className="flex gap-3">
              <div className="w-1/3">
                <InputField
                  label="House No."
                  placeholder="e.g. 12"
                  error={errors.houseNo?.message}
                  registration={register("houseNo")}
                  disabled={isLoading}
                />
              </div>
              <div className="flex-1">
                <InputField
                  label="Street"
                  placeholder="Enter street name"
                  error={errors.street?.message}
                  registration={register("street")}
                  disabled={isLoading}
                />
              </div>
            </div>

            <InputField
              label="State"
              placeholder="Enter your state"
              error={errors.state?.message}
              registration={register("state")}
              disabled={isLoading}
            />

            <InputField
              label="L.G.A"
              placeholder="Enter your L.G.A"
              error={errors.lga?.message}
              registration={register("lga")}
              disabled={isLoading}
            />

            <InputField
              label="ZIP Code"
              placeholder="Enter ZIP code"
              error={errors.zipCode?.message}
              inputMode="numeric"
              registration={register("zipCode")}
              disabled={isLoading}
            />
          </div>

          {/* Info box */}
          <div className="mt-4 bg-primary/5 border border-primary/10 rounded-xl p-4">
            <p className="text-xs text-muted-foreground leading-relaxed">
              📍 Ensure your address matches your utility bill, bank statement, or any government-issued document.
            </p>
          </div>

          {/* Submit Button */}
          <div className="mt-auto pt-6">
            <button
              type="submit"
              disabled={isLoading || !isValid}
              className="w-full py-4 bg-[#07187A] text-white rounded-xl font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting...</span>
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