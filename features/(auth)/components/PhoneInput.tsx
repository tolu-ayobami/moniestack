"use client";
import React from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { FieldError } from "react-hook-form";

type Props = {
  value: string;
  onChange: (v: string) => void;
  error?: FieldError;
};

export default function PhoneInputField({ value, onChange, error }: Props) {
  return (
    <div className="w-full flex flex-col space-y-1">
      <label className="text-sm text-gray-700 font-poppins">Phone Number</label>

      <PhoneInput
        country={"ng"}
        value={value}
        onChange={onChange}
        containerClass="w-full mt-2 bg-white"
        inputClass="!w-full px-3 py-5 !rounded-md border outline-none text-sm"
        buttonClass="!rounded-md bg-white"
        dropdownClass="text-sm bg-white"
      />

      {error && <span className="text-red-500 text-sm">{error.message}</span>}
    </div>
  );
}
