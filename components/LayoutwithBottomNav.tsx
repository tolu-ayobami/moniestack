import React, { ReactNode } from "react";
import BottomNav from "./Bottomnav";

type Props = { children: ReactNode };

export default function LayoutWithBottomNav({ children }: Props) {
  return (
    <div className="relative min-h-screen">
      <main className="pt-4 pb-16 md:pb-0">
        {children}
      </main>

      <div className="fixed bottom-0 left-0 right-0 md:hidden">
        <BottomNav />
      </div>
    </div>
  );
}
