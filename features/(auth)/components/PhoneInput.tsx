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
      <label className="text-sm text-foreground font-poppins">
        Phone Number
      </label>
      <div
        className={`mt-2 w-full rounded-md py-1 border bg-card 
          ${error ? "border-red-500" : "border-border focus-within:border-blue-500"}
        `}
      >
        <PhoneInput
          country="ng"
          value={value}
          onChange={onChange}
          enableSearch
          containerClass="!w-full phone-input-container"
          inputClass="!w-full px-3 py-5 text-sm 
          !bg-card !text-card-foreground !border-0 !outline-none"
          buttonClass="!border-0 !bg-transparent hover:!bg-transparent"
          dropdownClass="phone-input-dropdown"
          searchClass="phone-input-search"
        />
      </div>
      {error && (
        <span className="text-red-500 text-sm">{error.message}</span>
      )}
    </div>
  );
}