interface Option {
  label: string;
  value: string;
  percent?: string;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: (Option | string)[];
  onSelect: (value: string) => void;
  selected?: string;
}

export const SelectModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  options,
  onSelect,
  selected,
}) => {
  if (!isOpen) return null;

  const normalizedOptions: Option[] = options.map((opt) =>
    typeof opt === "string"
      ? { label: opt, value: opt } 
      : opt
  );

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/5 flex items-end justify-center z-50 backdrop-blur-sm px-1">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-6 animate-slide-up">

        <div className="mb-4 flex justify-center">
          <div className="w-16 h-1 bg-gray-300 rounded-full" />
        </div>

        <div className="flex flex-col gap-3">
          {normalizedOptions.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                onSelect(option.value);
                onClose();
              }}
              className={`w-full px-4 py-3 rounded-lg text-[#2A2D7C] text-center transition ${
                selected === option.value
                  ? "bg-[#F2F2F7]"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              <div className="flex gap-2 justify-center items-center">
                <span>{option.label}</span>

                {option.percent && (
                  <span className="text-md">{option.percent}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
