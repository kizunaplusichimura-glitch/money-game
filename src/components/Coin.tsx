"use client";

const coinStyles: Record<number, string> = {
  1: "bg-gradient-to-br from-gray-300 to-gray-400 border-gray-500 text-gray-700",
  5: "bg-gradient-to-br from-yellow-200 to-yellow-600 border-yellow-700 text-yellow-900",
  10: "bg-gradient-to-br from-amber-400 to-amber-700 border-amber-800 text-white",
  50: "bg-gradient-to-br from-gray-200 to-gray-400 border-gray-500 text-gray-700",
  100: "bg-gradient-to-br from-gray-100 to-gray-300 border-gray-400 text-gray-800",
  500: "bg-gradient-to-br from-yellow-400 to-yellow-600 border-yellow-700 text-yellow-900",
};

type Props = {
  value: number;
  onClick: () => void;
  size?: "normal" | "small";
};

export default function Coin({ value, onClick, size = "normal" }: Props) {
  const sizeClass = size === "small"
    ? "w-16 h-16 text-sm"
    : "w-20 h-20 sm:w-24 sm:h-24 text-base";

  return (
    <button
      onClick={onClick}
      className={`${sizeClass} rounded-full border-4 font-bold cursor-pointer
        flex flex-col items-center justify-center
        shadow-[0_5px_0_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-[0_2px_0_rgba(0,0,0,0.2)]
        transition-transform ${coinStyles[value] || ""}`}
    >
      <span className="text-lg sm:text-xl font-bold">{value}</span>
      <span className="text-xs">えん</span>
    </button>
  );
}
