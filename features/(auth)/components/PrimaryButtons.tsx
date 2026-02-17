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
            className={`w-full m-auto cursor-pointer  px-10 py-3 bg-[#07187A] text-white rounded-lg  ${loading ? "opacity-60 cursor-not-allowed" : ""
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




/*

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
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white shadow-lg z-50">
            <button
                {...rest}
                disabled={loading || rest.disabled}
                className={`w-full m-auto cursor-pointer px-10 py-3 bg-[#0D1227] text-white rounded-lg ${loading ? "opacity-60 cursor-not-allowed" : ""
                    } ${rest.className}`}
            >
                {loading ? (
                    <ClipLoader size={20} color="#ffffff" />
                ) : (
                    children
                )}
            </button>
        </div>
    );
}*/