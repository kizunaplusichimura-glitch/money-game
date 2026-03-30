"use client";

import { useState, useCallback } from "react";
import Coin from "./Coin";
import FeedbackModal from "./FeedbackModal";
import { useConfetti } from "./Confetti";
import {
  generateItem, QUESTIONS_PER_LEVEL, MAX_LEVEL,
  praises, encouragements, correctEmojis, pickRandom,
  type Item,
} from "./gameData";

type Props = {
  onFinish: (correct: number, total: number) => void;
};

type Feedback = {
  emoji: string;
  text: string;
  sub: string;
  subColor: string;
  buttonLabel: string;
  wasCorrect: boolean;
};

const COIN_VALUES = [1, 5, 10, 50, 100, 500] as const;

export default function GameScreen({ onFinish }: Props) {
  const [level, setLevel] = useState(1);
  const [questionNum, setQuestionNum] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [usedNames, setUsedNames] = useState<string[]>([]);
  const [currentItem, setCurrentItem] = useState<Item>(() => generateItem(1, []));
  const [selectedCoins, setSelectedCoins] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [itemKey, setItemKey] = useState(0);
  const spawnConfetti = useConfetti();

  const total = selectedCoins.reduce((a, b) => a + b, 0);

  const loadNextQuestion = useCallback((lvl: number, qNum: number, used: string[]) => {
    const item = generateItem(lvl, used);
    setCurrentItem(item);
    setUsedNames((prev) => [...prev, item.name]);
    setSelectedCoins([]);
    setLevel(lvl);
    setQuestionNum(qNum);
    setItemKey((k) => k + 1);
  }, []);

  const handlePay = () => {
    if (total === currentItem.price) {
      const newCorrect = correctCount + 1;
      setCorrectCount(newCorrect);
      spawnConfetti();

      let buttonLabel: string;
      if (questionNum >= QUESTIONS_PER_LEVEL) {
        buttonLabel = level < MAX_LEVEL ? "つぎのレベル！" : "けっかをみる";
      } else {
        buttonLabel = "つぎへ";
      }

      setFeedback({
        emoji: pickRandom(correctEmojis),
        text: pickRandom(praises),
        sub: `${currentItem.price}えん ぴったり！`,
        subColor: "text-green-600",
        buttonLabel,
        wasCorrect: true,
      });
    } else if (total < currentItem.price) {
      setFeedback({
        emoji: "🤔",
        text: pickRandom(encouragements),
        sub: `${total}えん だと たりないよ。あと ${currentItem.price - total}えん ひつようだよ！`,
        subColor: "text-orange-500",
        buttonLabel: "もういちど",
        wasCorrect: false,
      });
    } else {
      setFeedback({
        emoji: "😅",
        text: pickRandom(encouragements),
        sub: `${total}えん は おおすぎるよ。${total - currentItem.price}えん おおいよ！`,
        subColor: "text-red-500",
        buttonLabel: "もういちど",
        wasCorrect: false,
      });
    }
  };

  const handleNext = () => {
    if (!feedback) return;

    if (!feedback.wasCorrect) {
      setSelectedCoins([]);
      setFeedback(null);
      return;
    }

    setFeedback(null);

    if (questionNum >= QUESTIONS_PER_LEVEL) {
      if (level < MAX_LEVEL) {
        const newLevel = level + 1;
        setUsedNames([]);
        loadNextQuestion(newLevel, 1, []);
      } else {
        onFinish(correctCount, QUESTIONS_PER_LEVEL * MAX_LEVEL);
      }
    } else {
      loadNextQuestion(level, questionNum + 1, usedNames);
    }
  };

  const priceColor =
    total === currentItem.price ? "text-green-600" : total > currentItem.price ? "text-red-500" : "text-gray-800";

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-lg">
      {/* ステータスバー */}
      <div className="flex justify-between items-center w-full bg-white/80 rounded-2xl px-5 py-3 text-lg">
        <span className="text-purple-700 font-bold">レベル {level}</span>
        <span className="text-xl">{"⭐".repeat(correctCount)}</span>
        <span className="text-red-500 font-bold">{questionNum} / {QUESTIONS_PER_LEVEL}</span>
      </div>

      {/* 商品エリア */}
      <div className="bg-white rounded-3xl p-6 text-center w-full shadow-lg">
        <p className="text-gray-500 text-lg">きょうの おかいもの</p>
        <div key={itemKey} className="text-7xl my-3 animate-[itemAppear_0.5s_ease]">
          {currentItem.emoji}
        </div>
        <p className="text-xl text-gray-800">{currentItem.name}</p>
        <p className="text-3xl text-red-500 font-bold mt-1">{currentItem.price}えん</p>
      </div>

      {/* お支払いエリア */}
      <div className="w-full text-center">
        <p className="text-gray-600 mb-2">コインを えらんで おかねを はらおう！</p>
        <p className="text-xl font-bold mb-2">
          いま: <span className={priceColor}>{total}</span>えん
        </p>
        <div className="flex flex-wrap justify-center gap-2 min-h-[50px] bg-white/60 rounded-2xl p-3">
          {selectedCoins.map((coin, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedCoins((prev) => prev.filter((_, i) => i !== idx));
              }}
              className="text-sm bg-yellow-50 border-2 border-yellow-400 rounded-full px-3 py-1
                cursor-pointer hover:scale-110 transition-transform"
            >
              {coin}えん
            </button>
          ))}
        </div>
      </div>

      {/* コインウォレット */}
      <div className="flex flex-wrap justify-center gap-3">
        {COIN_VALUES.map((value) => (
          <Coin key={value} value={value} onClick={() => setSelectedCoins((prev) => [...prev, value])} />
        ))}
      </div>

      {/* アクションボタン */}
      <div className="flex gap-4 w-full">
        <button
          onClick={() => setSelectedCoins([])}
          className="flex-1 text-xl py-4 rounded-full text-white font-bold cursor-pointer
            bg-gradient-to-br from-gray-400 to-gray-500
            shadow-[0_5px_0_#5d6d7e] active:translate-y-1 active:shadow-[0_2px_0_#5d6d7e]
            transition-transform"
        >
          やりなおし
        </button>
        <button
          onClick={handlePay}
          className="flex-[2] text-xl py-4 rounded-full text-white font-bold cursor-pointer
            bg-gradient-to-br from-green-400 to-green-600
            shadow-[0_5px_0_#1e8449] active:translate-y-1 active:shadow-[0_2px_0_#1e8449]
            transition-transform"
        >
          おしはらい！
        </button>
      </div>

      {/* フィードバック */}
      <FeedbackModal
        show={feedback !== null}
        emoji={feedback?.emoji ?? ""}
        text={feedback?.text ?? ""}
        sub={feedback?.sub ?? ""}
        subColor={feedback?.subColor ?? ""}
        buttonLabel={feedback?.buttonLabel ?? ""}
        onNext={handleNext}
      />
    </div>
  );
}
