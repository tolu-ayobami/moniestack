import { Suspense } from "react";
import LoanPageClient from "./LoanAmount";
import ClipLoader from 'react-spinners/ClipLoader'

export default function Page() {
  
  return (
    <Suspense fallback={ <div className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
            <ClipLoader size={40} color="#07187A" />
            <p className="text-sm text-muted-foreground font-medium">Verifying PIN...</p>
          </div>}>
      <LoanPageClient />
    </Suspense>
  );
}
