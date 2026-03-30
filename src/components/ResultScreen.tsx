"use client";

import { useEffect } from "react";
import { useConfetti } from "./Confetti";

type Props = {
  correct: number;
  total: number;
  onRestart: () => void;
};

export default function ResultScreen({ correct, total, onRestart }: Props) {
  const spawnConfetti = useConfetti();
  const pct = correct / total;

  let stars: string;
  let message: string;
  if (pct >= 0.9) {
    stars = "🌟🌟🌟";
    message = "おかねマスター！ すばらしい！";
  } else if (pct >= 0.7) {
    stars = "🌟🌟";
    message = "とっても じょうず！";
  } else if (pct >= 0.5) {
    stars = "🌟";
    message = "がんばったね！ またやろう！";
  } else {
    stars = "💪";
    message = "れんしゅう すれば できるよ！";
  }

  useEffect(() => {
    if (pct >= 0.7) spawnConfetti();
  }, []);

  return (
    <div className="flex flex-col items-center text-center gap-4">
      <h1 className="text-4xl font-bold text-purple-700">おわり！</h1>
      <div className="text-6xl my-4">{stars}</div>
      <p className="text-2xl text-gray-800">
        {correct} / {total} もん せいかい！
      </p>
      <p className="text-xl text-gray-600">{message}</p>
      <button
        onClick={onRestart}
        className="text-2xl px-12 py-5 rounded-full text-white font-bold mt-6 cursor-pointer
          bg-gradient-to-br from-yellow-400 to-red-500
          shadow-[0_8px_0_#c0392b] active:translate-y-1 active:shadow-[0_4px_0_#c0392b]
          transition-transform"
      >
        もういっかい！
      </button>
    </div>
  );
}
