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

      <div className="flex-1 flex flex-col items-center px-4 ">

        <h2 className="text-2xl mt-10 font-bold text-foreground mb-3">Face Verification</h2>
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


        <div className="fixed  flex gap-3 bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-4 safe-area-bottom">
          <button
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1 py-4  border border-blue-500 text-blue-600 rounded-lg  font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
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