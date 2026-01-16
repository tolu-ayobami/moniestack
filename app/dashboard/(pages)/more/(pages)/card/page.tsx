"use client"
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";
import { useRouter } from "next/navigation";


export default function CardsScreen() {

  const router = useRouter()
  const handleGetCard = async () => {
    try {
      const response = await fetch('/api/request-atm-card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to request card');

      const result = await response.json();
      console.log('Card requested:', result);
    } catch (error) {
      console.error('Error requesting card:', error);
    }
  };

  return (
    <div className="mx-auto  min-h-screen">

      <HeaderWithBack title="Cards" subtitle="Lorem ipsum dolor acrt" />

      <div className="p-4 mt-8">

        <div className="flex flex-col gap-4 bg-[#293D88] rounded-2xl py-6 px-6 text-white mb-6 max-w-lg ">
          <div className="flex justify-between items-start ">
            <Image src="/icons/Chip.png" alt="chip" width={50} height={50}/>
             <Image src="/icons/Mastercard.png" alt="master" width={45} height={45}/>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-3xl">****  ****  **** </p>
            <p className="text-xl mb-2">1234</p>
          </div>
          <div className="flex justify-between items-center ">
            <div>
              <p className="text-[9px] opacity-80 mb-1">Cardholder Name</p>
              <p className="text-md font-semibold">Kingsley Chukwuemeka</p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[10px] opacity-80 mb-1">Expiry Date</p>
              <p className="font-noto text-2xl float-left">01/22</p>
            </div>
          </div>
        </div>


        <button
        onClick={() => router.push("/dashboard/new-card")}
          className="fixed bottom-40 right-5 bg-blue-950 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition z-50"
        >
          <Image src="/icons/plus.svg" alt="add" width={28} height={28} />
        </button>
        
        <div className="fixed bottom-6 left-0 right-4 flex flex-col gap-4 max-w-lg m-auto px-4">
          <button
            onClick={handleGetCard}
            className=" bg-blue-950 text-white py-3 rounded"
          >
            Set as default
          </button>

          <button className=" border border-gray-300 py-3 rounded ">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
