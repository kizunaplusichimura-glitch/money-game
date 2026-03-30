"use client";

import { useEffect } from "react";

const confettiChars = ["🎊", "⭐", "💫", "🌈", "🎀", "🎵", "💖", "✨"];

export function useConfetti() {
  return () => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const el = document.createElement("div");
        el.textContent = confettiChars[Math.floor(Math.random() * confettiChars.length)];
        el.style.cssText = `
          position: fixed; top: -10px; font-size: 2rem;
          left: ${Math.random() * 100}vw;
          animation: confetti-fall ${2 + Math.random() * 3}s linear forwards;
          pointer-events: none; z-index: 200;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 5000);
      }, i * 100);
    }
  };
}
