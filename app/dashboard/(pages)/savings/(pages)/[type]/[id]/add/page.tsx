
import AddSavingsForm from "@/components/savings/AddamountForm";

export default async function  Page({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {

  const { type, id } = await params;

  return (
    <AddSavingsForm
      savingsType={type}
      savingsId={id}
    />
  );
}