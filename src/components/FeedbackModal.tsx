"use client";

type Props = {
  show: boolean;
  emoji: string;
  text: string;
  sub: string;
  subColor: string;
  buttonLabel: string;
  onNext: () => void;
};

export default function FeedbackModal({ show, emoji, text, sub, subColor, buttonLabel, onNext }: Props) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
      <div className="bg-white rounded-3xl p-10 text-center animate-[popIn_0.3s_ease] max-w-[90%]">
        <div className="text-7xl">{emoji}</div>
        <div className="text-3xl font-bold mt-4">{text}</div>
        <div className={`text-lg mt-3 mb-5 ${subColor}`}>{sub}</div>
        <button
          onClick={onNext}
          className="text-xl px-10 py-4 rounded-full text-white font-bold cursor-pointer
            bg-gradient-to-br from-blue-400 to-blue-600
            shadow-[0_5px_0_#1a5276] active:translate-y-1 active:shadow-[0_2px_0_#1a5276]
            transition-transform"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
