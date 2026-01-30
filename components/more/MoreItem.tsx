"use client";
import Image from "next/image";

import Link from "next/link";

type Props = {
  label: string;
  href: string;
  image:string
};

export default function MoreItem({ label, href, image }: Props) {
  return (
    <Link href={href}>
      <div className="flex flex-col gap-2 shadow-sm border-grey-500 border-[1px] px-5 py-7 justify-center items-center flex-1 rounded-lg">
        <Image src={image} alt={label} width={30} height={30} />
        <span className="text-xs">{label}</span>
      </div>
    </Link>
  );
}
