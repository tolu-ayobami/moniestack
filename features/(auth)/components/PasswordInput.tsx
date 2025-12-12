"use client";

import { useState } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type PasswordInputProps = {
  label?: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
};

export default function PasswordInput({
  label,
  error,
  register,
}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="w-full flex flex-col space-y-1 relative">
      <label className="text-sm text-gray-700 font-poppins">{label}</label>

      <input
        type={show ? "text" : "password"}
        {...register}
        placeholder="Enter password"
        className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none"
      />

      <span
        className="absolute my-auto right-2 top-11 transform -translate-y-1/2 cursor-pointer"
        onClick={() => setShow(!show)}
      >
        {show ? <FaEye /> : <FaEyeSlash />}
      </span>

      {error && <span className="text-red-500 text-sm">{error.message}</span>}
    </div>

  );
}
