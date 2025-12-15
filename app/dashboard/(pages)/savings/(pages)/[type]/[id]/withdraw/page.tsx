import WithdrawForm from "@/components/savings//WithdrawForm";
import { use } from "react";
export default function Page({
   params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = use(params);
  return (
    <WithdrawForm
      savingsType={type}
      savingsId={id}
    />
  );
}
