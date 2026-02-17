"use client";

import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  loading = false,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "w-full rounded-lg py-3 font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed";

  const styles = {
    primary:
      "bg-[#07187A] text-white hover:bg-[#1a1f3a]",
    secondary:
      "bg-white border border-[#07187A] text-[#07187A] hover:bg-gray-50",
  };

  return (
    <button
      disabled={loading || props.disabled}
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}

      {loading ? "Loading..." : children}
    </button>
  );
}
