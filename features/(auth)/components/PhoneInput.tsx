"use client";
import React from "react";
import PhoneInput from "react-phone-input-2";
import { FieldError } from "react-hook-form";
import "react-phone-input-2/lib/style.css";

type Props = {
  value: string;
  onChange: (v: string) => void;
  error?: FieldError;
};

export default function PhoneInputField({ value, onChange, error }: Props) {
  return (
    <div className="w-full flex flex-col space-y-1">
      <label className="text-sm text-gray-700 font-poppins">
        Phone Number
      </label>

      
      <div
        className={`mt-2 w-full rounded-md py-1 border bg-white 
          ${error ? "border-red-500" : "border-gray-300 focus-within:border-blue-500"}
        `}
      >
        <PhoneInput
          country="ng"
          value={value}
          onChange={onChange}
          enableSearch
          containerClass="!w-full "
          inputClass="!w-full px-3 py-5 text-sm !border-0 !outline-none text-sm"
          buttonClass="!border-0 !bg-transparent"
          dropdownClass="text-sm bg-white shadow-md z-50 "
        />
      </div>

      {error && (
        <span className="text-red-500 text-sm">{error.message}</span>
      )}
    </div>
  );
}
