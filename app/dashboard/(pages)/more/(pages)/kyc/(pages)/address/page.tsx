"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import HeaderWithBack from "@/components/HeaderwithBack";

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

export default function ProofOfAddressPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);


  const {
    register,
    handleSubmit,
    formState: { errors },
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
    <div className="min-h-screen flex flex-col pt-3 ">
      <HeaderWithBack title="Proof of Address" subtitle="" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex-1 flex flex-col px-4 py-6 space-y-4"
      >
        <div className="flex-1 space-y-4">

          <div>
            <label className="text-sm text-gray-500 mb-1 block">House No.</label>
            <input
              {...register("houseNo")}
              placeholder="Input house number"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0D1227] ${errors.houseNo ? "border-red-500" : "border-gray-300"
                }`}
            />
            {errors.houseNo && <p className="text-red-500 text-xs mt-1">{errors.houseNo.message}</p>}
          </div>

          {/* Street */}
          <div>
            <label className="text-sm text-gray-500 mb-1 block">Street</label>
            <input
              {...register("street")}
              placeholder="Input street"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0D1227] ${errors.street ? "border-red-500" : "border-gray-300"
                }`}
            />
            {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>}
          </div>

          {/* State */}
          <div>
            <label className="text-sm text-gray-500 mb-1 block">State</label>
            <input
              {...register("state")}
              placeholder="Input state"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0D1227] ${errors.state ? "border-red-500" : "border-gray-300"
                }`}
            />
            {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
          </div>

          {/* L.G.A */}
          <div>
            <label className="text-sm text-gray-500 mb-1 block">L.G.A</label>
            <input
              {...register("lga")}
              placeholder="Input L.G.A"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0D1227] ${errors.lga ? "border-red-500" : "border-gray-300"
                }`}
            />
            {errors.lga && <p className="text-red-500 text-xs mt-1">{errors.lga.message}</p>}
          </div>

          {/* ZIP Code */}
          <div>
            <label className="text-sm text-gray-500 mb-1 block">ZIP Code</label>
            <input
              {...register("zipCode")}
              type="text"
              inputMode="numeric"
              placeholder="Input ZIP code"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0D1227] ${errors.zipCode ? "border-red-500" : "border-gray-300"
                }`}
            />
            {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>}
          </div>
        </div>

        {/* Buttons Section (Fixed at Bottom) */}
        <div className="flex gap-4 pt-6 pb-20 bg-white">
          <button
            type="button"
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1 py-4 border border-gray-300 rounded-lg text-black font-medium hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-4 bg-[#0D1227] text-white rounded-lg font-medium hover:bg-[#1a1f3a] disabled:bg-gray-300 flex items-center justify-center"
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