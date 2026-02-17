import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface NoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  loanData?: {
    loanAmount: number;
    duration: string;
    repaymentStartDate: string;
  };
}

export const NoticeModal: React.FC<NoticeModalProps> = ({
  isOpen,
  onClose,
  loanData
}) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleAccept = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/loans/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loanTypeId: "nysc_loan",
          loanAmount: loanData?.loanAmount,
          duration: loanData?.duration,
          repaymentStartDate: loanData?.repaymentStartDate,
          acceptedTerms: true
        })
      });

      const result = await response.json();

      if (result.success) {
        // Store the final loan details for success screen
        localStorage.setItem('loanApproval', JSON.stringify(result.data));

        // Navigate to success screen
        router.push('/dashboard/loans/request-success');
      } else {
        toast.error(result.message || "Failed to submit loan");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/5 flex items-end justify-center z-50 backdrop-blur-sm px-1"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-card w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]"
      >
        <div className="mb-4 flex justify-center mb-6">
          <div className="w-16 h-1 bg-gray-300 rounded-full" />
        </div>

        <div className="flex items-center gap-2">
          <Image src="/icons/info 1.svg" alt="logo" width={20} height={20} />
          <h2 className="text-lg font-semibold">Important Notice</h2>
        </div>

        <div className="overflow-y-auto flex-1 mb-4 mt-6">
          <p className="text-sm text-foreground">
            By accepting this loan agreement, you agree to the following terms:
          </p>
          <ul className="list-disc pl-5 mt-4 space-y-2 text-sm text-foreground">
            {/* <li>You will repay ₦{loanData.loanAmount.toLocaleString()} plus interest</li>
            <li>Monthly repayments start on {loanData.repaymentStartDate}</li>*/}
            <li>Late payments may incur additional charges</li>
            <li>Failure to repay may affect your credit score</li>
            <li>All terms are binding and legally enforceable</li>
          </ul>

          <p className="mt-4 text-sm text-foreground">
            Please read the full terms and conditions carefully before proceeding.
          </p>
        </div>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-red-500 border border-red-500 py-2 px-6 rounded-lg disabled:opacity-50"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            disabled={isSubmitting}
            className="text-white bg-[#07187A] py-2 px-6 rounded-lg disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin"></span>
                Processing...
              </>
            ) : (
              "Accept"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};