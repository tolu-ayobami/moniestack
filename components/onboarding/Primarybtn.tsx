"use client";

export  function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-lg bg-[#0D1227] text-white w-full px-10 py-3 hover:bg-[#1a1f3a] transition-colors">
      {children}
    </button>
  );
}


export  function SecondaryButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-lg bg-white border border-[#0D1227] text-[#0D1227] w-full px-10 py-3 hover:bg-gray-50 transition-colors">
      {children}
    </button>
  );
}
