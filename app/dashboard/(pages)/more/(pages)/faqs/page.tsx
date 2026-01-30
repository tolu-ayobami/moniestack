"use client"
import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqsScreen() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: "Do you have monthly transaction limit?",
      answer: "Yes, we have monthly transaction limits based on your account tier. Basic accounts have a limit of $10,000 per month, while premium accounts can transact up to $50,000 monthly."
    },
    {
      question: "How many bank account can I have?",
      answer: "You can have multiple bank accounts with us. There's no specific limit, but each account must meet our KYC requirements and minimum balance criteria."
    },
    {
      question: "Do I have to provide my BVN to get KYC?",
      answer: "Yes, providing your BVN (Bank Verification Number) is mandatory for KYC verification. This helps us verify your identity and comply with regulatory requirements."
    },
    {
      question: "Can I spend beyond my daily withdrawal limit?",
      answer: "No, daily withdrawal limits are set for security purposes. However, you can request a temporary limit increase by contacting our support team with valid documentation."
    },
    {
      question: "I added a recipient, how long will it take to become active?",
      answer: "New recipients are typically activated within 24 hours for security verification. You'll receive a notification once the recipient is ready for transactions."
    }
  ];

  const handleFaqClick = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleSupport = async () => {
    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to contact support');

      const result = await response.json();
      console.log('Support contacted:', result);
    } catch (error) {
      console.error('Error contacting support:', error);
    }
  };

  return (
    <div className=" mx-auto  min-h-screen pb-24">
      <HeaderWithBack title="Faqs" subtitle="Provide the necessary details" />

      <div className="px-4 mt-5">
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() => handleFaqClick(index)}
              className={`${
                expandedIndex === index
                  ? 'bg-blue-50 border border-blue-100'
                  : 'border border-gray-200'
              } rounded-lg p-4 cursor-pointer bg-white transition-all duration-200`}
            >
              <div className="flex justify-between items-center">
                <div className="font-medium flex-1 pr-2 text-sm">{faq.question}</div>
                {expandedIndex === index ? (
                  <ChevronDown className="w-5 h-5 flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-5 h-5 flex-shrink-0" />
                )}
              </div>
              
              {expandedIndex === index && (
                <div className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      {/* <button
          onClick={handleSupport}
          className="fixed bottom-6 left-4 right-4 max-w-lg mx-auto m-auto bg-blue-950 text-white py-3 rounded"
        >
          Support
        </button>*/}
      </div>
    </div>
  );
}