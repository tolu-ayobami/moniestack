import React from "react";
import { FieldError, UseFormRegister } from "react-hook-form";

type Props = {
  register: UseFormRegister<any>;
  error?: FieldError;
};

export default function ConsentCheckbox({ register, error }: Props) {
  return (
    <>
      <div className="mt-4 flex items-start items-center gap-3">
        <input
          type="checkbox"
          id="consent"
          {...register("consent")}
          className="mt-1 h-6 w-6 cursor-pointer"
          style={{
            accentColor: "#2A2D7C",
            borderRadius: "4px",
            backgroundColor: "bg-card"
          }}
        />

        <label
          htmlFor="consent"
          className="text-sm text-primary-text font-poppins leading-tight cursor-pointer"
        >
          I consent to Moniestack <span className="font-bold">Terms & Conditions</span>
        </label>
      </div>

      {error && (
        <span className="text-red-500 text-sm">{error.message}</span>
      )}
    </>
  );
}