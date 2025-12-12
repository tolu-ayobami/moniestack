
import React, { ReactNode } from "react";
import BottomNav from "./Bottomnav"

type Props = { children: ReactNode };

export default function LayoutWithBottomNav({ children }: Props) {
  return (
    <div className="relative min-h-screen">
      <main className="pb-20">{children}</main> 
      <BottomNav />
    </div>
  );
}
