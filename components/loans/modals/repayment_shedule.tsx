import React from "react";
import { toast } from 'react-toastify';

interface RepaymentScheduleItem {
    month: number;
    amount: number;
}

interface ScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    duration: string | null;
    schedule: RepaymentScheduleItem[];
}

const getOrdinal = (number: number): string => {
    if (number === 1) return '1st';
    if (number === 2) return '2nd';
    if (number === 3) return '3rd';
    return `${number}th`;
};

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
    isOpen,
    onClose,
    duration,
    schedule,
}) => {
    if (!isOpen) return null;

    if (!duration) {
        toast.error('Please select loan duration first');
        return null;
    }

    return (
        <div 
             className="fixed inset-0 flex items-end justify-center z-50 backdrop-blur-sm px-1"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-t-[28px] w-full max-w-md px-4 pt-3 pb-6 animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Drag handle */}
                <div className="flex justify-center mb-5">
                    <div className="w-[60px] h-[5px] bg-gray-300 rounded-full"></div>
                </div>

                {/* Title */}
                <h2 className="text-lg font-bold text-center mb-4">
                    Repayment Schedule
                </h2>

                {/* Schedule list */}
                <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
                    {schedule.map((item, index) => (
                        <div key={item.month}>
                            <div className="py-4 flex justify-between items-center">
                                <span className="text-[15px] text-black/87">
                                    {getOrdinal(item.month)} Month
                                </span>
                                <span className="text-[17px] font-bold text-[#2A2D7C]">
                                    ₦ {item.amount.toLocaleString()}
                                </span>
                            </div>
                            {index < schedule.length - 1 && (
                                <div className="h-[1px] bg-gray-200"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};