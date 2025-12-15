import { use } from "react";
import AddSavingsForm from "@/components/savings/AddamountForm";

export default function Page({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {

  const { type, id } = use(params);

  return (
    <AddSavingsForm
      savingsType={type}
      savingsId={id}
    />
  );
}