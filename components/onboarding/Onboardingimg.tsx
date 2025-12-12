"use client";
import Image from "next/image";

export default function OnboardingImage({ src }: { src: string }) {
  return (
    <div className="flex mt-10 relative justify-center">
      <Image src="/icons/noise1.png" width={70} height={70} className="absolute right-[50px] top-[40px] z-40" alt="" />

      <Image src={src} width={200} height={200} className="z-50" alt="" />

      <Image src="/icons/noise1.png" width={70} height={70} className="absolute left-[30px] top-[180px] z-40" alt="" />
    </div>
  );
}
