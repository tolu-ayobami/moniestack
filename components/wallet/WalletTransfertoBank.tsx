"use client";

import React, { Fragment } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import HeaderWithBack from "@/components/HeaderwithBack";

const transferSchema = z.object({
  amount: z
    .number({ message: "Amount is required" })
    .min(100, "Minimum amount is ₦100"),
  bank: z.string().min(1, "Please select a bank"),
  accountNumber: z
    .string()
    .regex(/^\d{10}$/, "Account number must be 10 digits"),
});

type TransferFormData = z.infer<typeof transferSchema>;

type WalletTransferFormProps = {
  banks: { label: string; value: string }[];
  onSubmit: (data: TransferFormData) => void;
  title?: string;
  subtitle?: string;
  loading?: boolean;
};

export default function WalletTransferForm({
  banks,
  onSubmit,
  title = "Send money",
  subtitle = "Enter the details to send money",
  loading = false,
}: WalletTransferFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
    mode: "onChange",
    defaultValues: {
      amount: undefined,
      bank: "",
      accountNumber: "",
    },
  });

  const submit = (data: TransferFormData) => {
    onSubmit(data);
  };

  return (
    <div className="flex items-center justify-center px-4 overflow-hidden ">
      <form
        onSubmit={handleSubmit(submit)}
        className="w-full max-w-md space-y-6"
      >
        <HeaderWithBack title={title} subtitle={subtitle} />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <input
            type="number"
            {...register("amount", { valueAsNumber: true })}
            placeholder="₦0.00"
            className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-0 border-gray-300"
          />
          {errors.amount && (
            <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
          )}
        </div>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Bank
          </label>

          <Controller
            control={control}
            name="bank"
            render={({ field }) => (
              <Listbox value={field.value} onChange={field.onChange}>
                <div className="relative">
                  <Listbox.Button className="relative bg-white w-full cursor-default rounded-lg border px-3 py-3 text-left text-sm focus:outline-none border-gray-300">
                    <span className="block truncate">
                      {field.value
                        ? banks.find((b) => b.value === field.value)?.label
                        : "Select a bank"}
                    </span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                      <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
                    </span>
                  </Listbox.Button>

                  <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-10">
                      {banks.map((bank) => (
                        <Listbox.Option
                          key={bank.value}
                          value={bank.value}
                          className={({ active }) =>
                            `relative cursor-default select-none py-2 pl-3 pr-9 ${
                              active ? "bg-gray-100 text-black" : "text-gray-900"
                            }`
                          }
                        >
                          {({ selected }) => (
                            <>
                              <span
                                className={`block truncate ${
                                  selected ? "font-semibold" : "font-normal"
                                }`}
                              >
                                {bank.label}
                              </span>
                              {selected && (
                                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-black">
                                  <CheckIcon className="h-5 w-5" />
                                </span>
                              )}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </Transition>
                </div>
              </Listbox>
            )}
          />
          {errors.bank && (
            <p className="text-red-500 text-sm mt-1">{errors.bank.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Number
          </label>
          <input
            type="text"
            {...register("accountNumber")}
            placeholder="1234567890"
            className="w-full rounded-lg border px-3 py-3 text-sm outline-none focus:ring-0 border-gray-300"
          />
          {errors.accountNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.accountNumber.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || isSubmitting}
          className="fixed bottom-6 left-4 right-4 bg-black text-white py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Processing..." : "Continue"}
        </button>
      </form>
    </div>
  );
}
