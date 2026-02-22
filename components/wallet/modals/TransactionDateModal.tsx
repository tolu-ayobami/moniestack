"use client";

import { useState } from "react";

type Props = {
  onClose: () => void;
  onApply: (startDate?: Date, endDate?: Date) => void;
};

export default function TransactionFilterModal({
  onClose,
  onApply,
}: Props) {
  const [showCustom, setShowCustom] = useState(false);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  
  const applyLast7Days = () => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 7);

    onApply(start, end);
    onClose();
  };

  const applyCurrentMonth = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    onApply(start, end);
    onClose();
  };

  const applyPreviousMonth = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);

    onApply(start, end);
    onClose();
  };

  const applyCustomDate = () => {
    if (!startDate || !endDate) return;

    onApply(new Date(startDate), new Date(endDate));
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex items-end justify-center z-50 backdrop-blur-sm px-1"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-background w-full rounded-t-3xl p-4 animate-slide-up flex flex-col"
      >
        
        <div className="flex justify-center mb-3">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>

    
        {!showCustom ? (
          <div className="space-y-4 p-2">
            <button
              onClick={applyLast7Days}
              className="w-full py-2 text-md font-semibold text-primary-text hover:bg-[#F2F2F7]"
            >
              Last 7 Days
            </button>

            <button
              onClick={applyCurrentMonth}
              className="w-full py-2 text-md font-semibold text-primary-text  hover:bg-[#F2F2F7]"
            >
              Current Month
            </button>

            <button
              onClick={applyPreviousMonth}
              className="w-full py-2 text-md font-semibold text-primary-text  hover:bg-[#F2F2F7]"
            >
              Previous Month
            </button>

            <button
              onClick={() => setShowCustom(true)}
              className="w-full py-2 text-md font-semibold text-primary-text  hover:bg-[#F2F2F7]"
            >
              Custom Date
            </button>
          </div>
        ) : (
          
          <div className="space-y-4 p-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />

            <button
              onClick={applyCustomDate}
              className="w-full py-3 bg-[#2A2D7C] text-white rounded-lg font-semibold"
            >
              Apply Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
