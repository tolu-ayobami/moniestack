"use client";
import { useRouter } from "next/navigation";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";

export default function KYCSelectionPage() {
  const router = useRouter();

  return (
    <div className="pt-3">
      <HeaderWithBack title="Verification" subtitle="" />

      <div className="mt-8 px-4">
        {/* NIN Option */}
        <div
          onClick={() => router.push("/dashboard/more/kyc/nin")}
          className="p-4 border border-border bg-card rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <div className="flex flex-col gap-1">
            <div className=" rounded-lg">
              <Image
                src="/icons/kycnin.svg"
                alt="NIN"
                width={24}
                height={24}
                className="w-fit"

              />
            </div>
            <div className="flex ">
              <div className="flex-1 ">
                <h3 className="text-sm font-semibold text-foreground">
                  National Identification Number (NIN)
                </h3>
                <p className="text-xs text-foreground mt-1">
                  <span className="font-semibold text-foreground">Don’t have your NIN?</span> Dial *346# on your registered number.
                </p>
              </div>
              <Image
                src="/icons/rightarr.svg"
                alt="arrow"
                width={24}
                height={24}
                className="w-fit text-foreground"
              />
            </div>
          </div>
        </div>

        {/* BVN Option */}
        <div
          onClick={() => router.push("/dashboard/more/kyc/bvn")}
          className="p-4 border border-border bg-card rounded-lg cursor-pointer hover:bg-gray-50 transition-colors mt-4"
        >
          <div className="flex flex-col gap-1">
            <div className=" rounded-lg">
              <Image
                src="/icons/kycbvn.svg"
                alt="BVN"
                width={24}
                height={24}
                className="w-fit"
              />
            </div>
            <div className="flex ">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground">
                  Bank Verification Number (BVN)
                </h3>
                <p className="text-xs text-foreground mt-1">
                  <span className="font-semibold text-foreground">Don’t have your BVN?</span> Dial *566*57# on your registered number.
                </p>
              </div>
              <Image
                src="/icons/rightarr.svg"
                alt="arrow"
                width={24}
                height={24}
                className="w-fit"
              />
            </div>
          </div>
        </div>

        {/* Info Message */}
        <div className="p-3 rounded-lg mt-4">
          <div className="flex items-start gap-2">
            <Image
              src="/icons/info 1.svg"
              alt="info"
              width={20}
              height={20}
              className="mt-0.5"
            />
            <p className="text-xs text-primary-text flex-1">
              You can proceed with anyone now, but you will have to provide the
              other for the upgrade of your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}