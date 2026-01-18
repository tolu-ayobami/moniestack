"use client";
import { InputHTMLAttributes } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type TextInputProps = {
  label?: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
} & InputHTMLAttributes<HTMLInputElement>;

export default function TextInput({
  label,
  error,
  register,
  ...rest
}: TextInputProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-medium">{label}</label>}

      <input
        {...register}
        {...rest}
        className={`border bg-white w-full rounded-lg px-3 py-2 focus:outline-none border-gray-300
        }`}
      />

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
}
