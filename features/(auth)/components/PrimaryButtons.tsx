"use client";

import { ButtonHTMLAttributes } from "react";
import { ClipLoader } from "react-spinners";

type PrimaryButtonProps = {
    loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function PrimaryButton({
    loading = false,
    children,
    ...rest
}: PrimaryButtonProps) {
    return (
        <button
            {...rest}
            disabled={loading || rest.disabled}
            className={`fixed bottom-6 left-4 right-4 cursor-pointer  px-10 py-3 bg-[#0D1227] text-white rounded-lg  ${loading ? "opacity-60 cursor-not-allowed" : ""
                } ${rest.className}`}
        >
            {loading ? (
                <ClipLoader size={20} color="#ffffff" />
            ) : (
                children
            )}
        </button>
    );
}
