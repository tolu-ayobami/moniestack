"use client"
import React, { useEffect, useState } from "react";
import { MapPin, Phone, Mail, ArrowRightIcon, MessageCircle } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { getConversation } from "@/services/chat";

export default function ContactScreen() {
  const router = useRouter();
  const [conversation, setConversation] = useState<any>(null);


  useEffect(() => {
    getConversation()
      .then((res) => {
        setConversation(res.data);

      })
      .catch((err) => {
        console.log(err);
      });
  }, []);


  return (
    <div className="flex flex-col h-dvh bg-moniestack-gradient">
      <HeaderWithBack title="Contact Us" subtitle="Lorem ipsum dolor sit amet" />

      <div className="flex-1 overflow-y-auto px-4 mt-6 pb-24">
        <div className="space-y-5">
          <div className="bg-card rounded-lg p-4 flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-foreground">
                51, Adetokunbo Ademola Crescent, Lekki Phase I, Lagos.
              </div>
            </div>
            <button className="w-8 h-8  rounded-full flex items-center justify-center flex-shrink-0">
              <Image src="/icons/Copy1.svg" alt="copy" width={20} height={20} />
            </button>
          </div>

          <div className="bg-card rounded-lg p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-foreground">Phone Number</div>
            </div>
            <button className="w-8 h-8  rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 text-green-600" />
            </button>
          </div>

          <div className="bg-card rounded-lg p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-foreground">Email Address</div>
            </div>
            <button className="w-8 h-8  rounded-full flex items-center justify-center flex-shrink-0">
              <Image src="/icons/Copy1.svg" alt="copy" width={20} height={20} />
            </button>
          </div>

          <div onClick={() =>
            router.push(`/dashboard/more/contact/chat/${conversation.conversationId}`)
          } className="bg-card rounded-lg p-4 mt-12 flex items-center justify-between gap-3">
            <div className="p-2 bg-[#07187A]/10 rounded-xl">
              <MessageCircle className="text-foreground" size={24} />
            </div>
            <div className="rounded-xl  cursor-pointer">
              <h2 className="font-medium text-sm">Live Chat</h2>
              <p className="text-sm text-gray-500">
                Usually replies within 5 minutes.
              </p>
            </div>
            <ArrowRightIcon className="w-5 h-5 text-foreground" />
          </div>
        </div>

        {/*<button className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto bg-blue-950 text-white py-3 rounded">
          Continue
        </button>*/}
      </div>
    </div>
  );
}