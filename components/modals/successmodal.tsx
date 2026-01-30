"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type SuccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  iconSrc?: string;
  actionLabel?: string;
  actionurl:string;
};

export function SuccessModal({
  isOpen,
  onClose,
  title,
  message,
  iconSrc = "/icons/success.svg",
  actionLabel = "Back",
  actionurl
}: SuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 90,
        spread: 360,
        startVelocity: 35,
        origin: { x: Math.random(), y: 0 },
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0D1227] flex items-center justify-center px-6">
      <div className="text-center max-w-md w-full">
        {/* Icon scale (elastic) */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          <Image
            src={iconSrc}
            alt="Success"
            width={100}
            height={100}
            className="mx-auto"
          />
        </motion.div>

        {/* Text fade */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white text-xl font-semibold mt-10"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-white text-sm mt-3"
        >
          {message}
        </motion.p>

        {/* Button */}
        <Link href={actionurl}>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={onClose}
          className="mt-16 w-full bg-white text-black py-3 rounded-lg font-semibold"
        >
          {actionLabel}
        </motion.button>
        </Link>
      </div>
    </div>
  );
}
