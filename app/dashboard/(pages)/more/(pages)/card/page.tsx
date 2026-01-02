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
    <div className="max-w-md mx-auto  min-h-screen">

      <HeaderWithBack title="Cards" subtitle="Lorem ipsum dolor acrt" />

      <div className="p-4 mt-8">

        <div className="flex flex-col gap-4 bg-[#2A2D7C] rounded-xl py-6 px-6 text-white mb-6">
          <div className="flex justify-between items-start ">
            <div className="w-10 h-8 bg-yellow-400 rounded"></div>
            <span className="text-xs">VISA</span>
          </div>
          <div className="text-lg tracking-wider ">
            **** **** **** 1234
          </div>
          <div className="flex justify-between text-sm">
            <div>
              <div className="text-xs opacity-80 mb-1">Cardholder Name</div>
              <div>Kingsley Chukwuemeka</div>
            </div>
            <div>
              <div className="text-xs opacity-80 mb-1">Expiry Date</div>
              <div>01/22</div>
            </div>
          </div>
        </div>


        <button
        onClick={() => router.push("/dashboard/new-card")}
          className="fixed bottom-40 right-5 bg-blue-950 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition z-50"
        >
          <Image src="/icons/plus.svg" alt="add" width={28} height={28} />
        </button>
        
        <div className="fixed bottom-6 left-0 right-4 flex flex-col gap-4 w-full px-4">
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
