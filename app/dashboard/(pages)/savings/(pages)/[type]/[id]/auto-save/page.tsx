import AutoSaveForm from "@/components/savings/Autosaveform"
export default async function Page({
   params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  return (
    <AutoSaveForm
      savingsType={type}
      savingsId={id}
    />
  );
}
