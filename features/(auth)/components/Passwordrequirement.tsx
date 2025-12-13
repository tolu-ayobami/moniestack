import React from "react";

type Props = {
  requirements: {
    capital: boolean;
    lowercase: boolean;
    number: boolean;
    special: boolean;
    minLength: boolean;
  };
};

export default function PasswordRequirements({ requirements }: Props) {
  const items = [
    { key: "minLength", label: "8 Characters" },
    { key: "number", label: "Numbers" },
    { key: "lowercase", label: "A lowercase letter" },
    { key: "capital", label: "An uppercase letter" },
    { key: "special", label: "A special character" },
  ];

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {items.map((item) => {
        const met = requirements[item.key as keyof typeof requirements];

        return (
          <div
            key={item.key}
            className={`text-sm px-3 py-2 rounded-3xl transition-all duration-200 ${
              met
                ? "bg-[#2A2D7C] text-white"
                : "text-gray-700 bg-transparent"
            }`}
            style={
              met
                ? { border: "2px solid #2A2D7C" }
                : { border: "2px dashed #d1d5db" }
            }
          >
            {item.label}
          </div>
        );
      })}
    </div>
  );
}