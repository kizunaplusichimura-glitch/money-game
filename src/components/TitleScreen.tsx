"use client";

type Props = {
  onStart: () => void;
};

export default function TitleScreen({ onStart }: Props) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <h1 className="text-5xl font-bold text-red-500 drop-shadow-[3px_3px_0_white] sm:text-6xl">
        おかいものゲーム
      </h1>
      <p className="text-xl text-purple-700 font-medium">
        おかねの つかいかたを まなぼう！
      </p>
      <div className="text-7xl my-4">🛒💰</div>
      <button
        onClick={onStart}
        className="text-2xl px-12 py-5 rounded-full text-white font-bold
          bg-gradient-to-br from-yellow-400 to-red-500
          shadow-[0_8px_0_#c0392b] active:translate-y-1 active:shadow-[0_4px_0_#c0392b]
          transition-transform animate-bounce cursor-pointer"
      >
        はじめる！
      </button>
    </div>
  );
}
