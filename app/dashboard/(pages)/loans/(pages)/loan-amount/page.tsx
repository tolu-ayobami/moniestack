import { Suspense } from "react";
import LoanPageClient from "./LoanAmount";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoanPageClient />
    </Suspense>
  );
}
