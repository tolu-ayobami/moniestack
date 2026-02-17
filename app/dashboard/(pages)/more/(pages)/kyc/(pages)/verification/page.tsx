"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";

export default function FaceVerificationPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    setIsLoading(true);
    // Navigate to camera capture screen
    router.push("/dashboard/more/kyc/verification/face-capture");
  };

  return (
    <div className="h-dvh flex flex-col pt-1">

      <HeaderWithBack
        title="Face Verification"
        subtitle="Lorem ipsum dolor acrt"
      />

      <div className="flex-1 flex flex-col items-center px-6 ">

        <div className="w-48 h-48 mb-6 flex items-center justify-center">
          <Image src="/icons/pics.svg" alt="Face Icon" width={150} height={150} />
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-3">Face Verification</h2>
        <p className="text-foreground text-center mb-8 px-4">
          Take a live selfie for secure matching.
        </p>


        <div className="w-full bg-card rounded-2xl p-6 mb-auto">
          <h3 className="text-sm text-foreground mb-4">
            We recommend that you...
          </h3>

          <div className="space-y-5">

            <div className="flex items-start items-center  gap-3">
              <Image src="/icons/bright.svg" alt="bright" width={30} height={30} />
              <p className="text-sm text-foreground leading-relaxed pt-2">
                Stay in a bright environment
              </p>
            </div>

            <div className="flex items-start items-center gap-3">
              <Image src="/icons/instructions.svg" alt="bright" width={30} height={30} />
              <p className="text-sm text-foreground leading-relaxed pt-2">
                Remove glasses, hats, hijabs, face masks, or any other face coverings.
              </p>
            </div>


            <div className="flex items-start items-center gap-3">
              <Image src="/icons/glasses.svg" alt="bright" width={30} height={30} />
              <p className="text-sm text-foreground leading-relaxed pt-2">
                Follow the instructions during the face capture.
              </p>
            </div>
          </div>
        </div>


        <div className="w-full flex gap-4 pt-5 pb-8">
          <button
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1 py-4 bg-white border border-gray-300 rounded-lg text-black font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleContinue}
            disabled={isLoading}
            className="flex-1 py-4 bg-[#07187A] text-white rounded-lg font-semibold hover:bg-[#1a1f3a] transition-colors disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}