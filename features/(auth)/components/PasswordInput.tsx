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
    <div className="w-full flex flex-col gap-1">
      {label && <label className="text-sm text-foreground font-poppins">{label}</label>}

      <div style={{ position: "relative", width: "100%" }}>
        <input
          type={show ? "text" : "password"}
          {...register}
          placeholder="Enter password"
          className="w-full rounded-lg border border-border bg-card px-3 py-3 text-sm outline-none"
          style={{ paddingRight: "40px" }}
        />

        <button
          type="button"
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShow(!show)}
        >
          {show ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
        </button>
      </div>

      {error && <span className="text-red-500 text-sm">{error.message}</span>}
    </div>
  );
}