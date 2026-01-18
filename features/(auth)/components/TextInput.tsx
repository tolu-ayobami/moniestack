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
         className={`w-full h-12 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none
        }`}
      />

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
}
