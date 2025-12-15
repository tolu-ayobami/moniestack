import AutoSaveForm from "@/components/savings/AutosaveForm";
import { use } from "react";
export default function Page({
   params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = use(params);
  return (
    <AutoSaveForm
      savingsType={type}
      savingsId={id}
    />
  );
}
