import WithdrawForm from "@/components/savings//WithdrawForm";

export default async function Page({
   params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  return (
    <WithdrawForm
      savingsType={type}
      savingsId={id}
    />
  );
}
