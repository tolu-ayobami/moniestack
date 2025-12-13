import Image from "next/image";
import Link from "next/link";

export const NoticeModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/5 flex items-end justify-center z-50 backdrop-blur-sm px-1">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-4 animate-slide-up flex flex-col max-h-[85vh]">

        <div className="mb-4 flex justify-center mb-6">
          <div className="w-16 h-1 bg-gray-300 rounded-full" />
        </div>


        <div className="flex items-center gap-2">
          <Image src="/icons/info 1.svg" alt="lgog" width={20} height={20} />
          <h2 className="text-lg font-semibold">Important Notice</h2>
        </div>


        <div className="overflow-y-auto flex-1 mb-4 mt-6">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Tortor consequat id porta nibh venenatis cras sed felis. Morbi tristique senectus et netus et malesuada. Amet porttitor eget dolor morbi non arcu risus. Nisi quis eleifend quam adipiscing. Nunc sed velit dignissim sodales ut eu sem. In est ante in nibh mauris cursus mattis molestie. Elementum nibh tellus molestie nunc non. Habitant morbi tristique senectus et netus et. Sit amet aliquam id diam maecenas ultricies mi eget. Vestibulum sed arcu non odio euismod lacinia at quis risus. Purus ut faucibus pulvinar elementum. Suspendisse sed nisi lacus sed viverra. Vulputate odio ut enim blandit volutpat. Magna etiam tempor orci eu lobortis elementum nibh tellus molestie. Sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula. Phasellus faucibus scelerisque eleifend donec pretium.

            Enim sed faucibus turpis in eu mi bibendum Habitant morbi tristique senectus et netus et. Sit amet aliquam id diam maecenas ultricies mi eget. Vestibulum sed arcu non odio euismod lacinia at quis risus. Purus ut faucibus pulvinar elementum. Suspendisse sed nisi lacus sed viverra. Vulputate odio ut enim blandit volutpat. Magna etiam tempor orci eu lobortis
          </p>
        </div>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={onClose}
            className="text-red-500 border border-red-500 py-2 px-4 rounded-lg"
          >
            Decline
          </button>
          <Link href="/dashboard/loans/request-success">
            <button
              onClick={onClose}
              className="text-white bg-[#0D1227] py-2 px-4 rounded-lg"
            >
              Accept
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
