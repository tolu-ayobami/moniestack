"use client";
import { MessagesSquare } from "lucide-react";
import { Notification } from "iconsax-reactjs";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getConversation } from "@/services/chat";

export default function DashboardHeader() {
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
    <div className="sticky top-0 z-50 mt-2  border-b border-border flex items-center justify-between px-4 bg-background/80 backdrop-blur-md  py-2 md:py-4">

      <div onClick={() => router.push("/dashboard/more/profile")} className="flex items-center gap-3">
        <div className="relative">
          <Image
            src="/icons/avater.svg"
            alt="avatar"
            width={40}
            height={40}
            className="rounded-full border-2 border-primary/10"
          />
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        <div className="flex flex-col">
          <p className="font-semibold text-foreground text-sm">Welcome back</p>
          <p className="font-bold text-foreground text-base -mt-1">Tolu Ayobami</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          data-testid="message"
          onClick={() =>
            router.push(`/dashboard/more/contact/chat/${conversation.conversationId}`)
          }
          className="p-2 rounded-full  hover:bg-black/5 transition-colors relative"
        >
          <MessagesSquare size={22} className="text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        <button
          data-testid="notification"
          className="p-2 rounded-full  hover:bg-black/5 transition-colors relative"
        >
          <Notification size={22} className="text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

    </div>
  );
}
