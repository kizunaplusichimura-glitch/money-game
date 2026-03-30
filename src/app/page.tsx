"use client";

import { useState, useCallback } from "react";
import TitleScreen from "@/components/TitleScreen";
import GameScreen from "@/components/GameScreen";
import ResultScreen from "@/components/ResultScreen";

export default function Home() {
  const [screen, setScreen] = useState<"title" | "game" | "result">("title");
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleStart = useCallback(() => {
    setTotalCorrect(0);
    setTotalQuestions(0);
    setScreen("game");
  }, []);

  const handleFinish = useCallback((correct: number, total: number) => {
    setTotalCorrect(correct);
    setTotalQuestions(total);
    setScreen("result");
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      {screen === "title" && <TitleScreen onStart={handleStart} />}
      {screen === "game" && <GameScreen onFinish={handleFinish} />}
      {screen === "result" && (
        <ResultScreen
          correct={totalCorrect}
          total={totalQuestions}
          onRestart={handleStart}
        />
      )}
    </main>
  );
}
