"use client"
import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";
import Image from "next/image";

export default function ContactScreen() {
  return (
    <div className=" mx-auto bg-moniestack-gradient min-h-screen">
      <HeaderWithBack title="Contact Us" subtitle="Lorem ipsum dolor sit amet" />

      <div className="px-4 mt-5">
        <div className="space-y-3">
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
        </div>

        {/*<button className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto bg-blue-950 text-white py-3 rounded">
          Continue
        </button>*/}
      </div>
    </div>
  );
}