"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

type SuccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  iconSrc?: string;
  actionLabel?: string;
  actionHref?: string;
};

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  iconSrc,
  actionLabel,
  actionHref,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className={`${title === "Repayment Successful" ? "bg-[#0D1227]" : "bg-[white]"}  w-full h-full max-h-screen flex flex-col items-center justify-center overflow-hidden px-6`}>
        <div className="flex flex-col gap-4 items-center text-center max-w-md">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt="Success"
              width={120}
              height={120}
              className="mb-4"
            />
          )}

          <h1 className={`${title === "Repayment Successful" ? "text-white" : ""} text-2xl font-semibold `}>{title}</h1>

          <p className={`${title === "Repayment Successful" ? "text-white" : ""} text-2xl font-semibold mt-1 text-sm max-w-xs`}>{message}</p>

          <div className="flex w-full mt-4">
            {actionHref ? (
              <Link
                href={actionHref}
                onClick={onClose}
                className={`${title === "Repayment Successful" ? "text-[#0D1227] bg-white" : " text-white bg-[#0D1227]"} w-full py-3  rounded-lg font-semibold text-center`
            }
              >
                {actionLabel}
              </Link>
            ) : (
              <button
                onClick={onClose}
                className={`${title === "Repayment Successful" ? "text-[#0D1227] bg-white" : "text-white bg-[#0D1227] "} text-2xl font-semibold w-full py-3  rounded-lg font-semibold`}
              >
                {actionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};