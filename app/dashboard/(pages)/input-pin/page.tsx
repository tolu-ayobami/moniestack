import { Suspense } from "react";
import InputPinClient from "./InputPinClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <InputPinClient />
    </Suspense>
  );
}
