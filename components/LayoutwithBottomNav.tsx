
import React, { ReactNode } from "react";
import BottomNav from "./Bottomnav"

type Props = { children: ReactNode };

export default function LayoutWithBottomNav({ children }: Props) {
  return (
    <div className="relative h-screen">
      <main className="pt-4 pb-12">{children}</main> 
      <BottomNav />
    </div>
  );
}
