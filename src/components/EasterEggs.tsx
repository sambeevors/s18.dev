"use client";

import { useCallback, useEffect, useState } from "react";
import { useKonamiCode } from "@/hooks/useKonamiCode";

function Confetti() {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      color: string;
      rotation: number;
      scale: number;
    }>
  >([]);

  useEffect(() => {
    const colors = [
      "#ffc967",
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#ff9ff3",
    ];
    const newParticles = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20 - Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)] ?? "#ffc967",
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5,
    }));
    setParticles(newParticles);

    const timeout = setTimeout(() => {
      setParticles([]);
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute size-3 animate-fall"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg) scale(${p.scale})`,
            animation: `fall 3s ease-out forwards`,
            animationDelay: `${Math.random() * 0.5}s`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

function AchievementToast({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const timeout = setTimeout(onClose, 5000);
    return () => clearTimeout(timeout);
  }, [onClose]);

  return (
    <div className="fixed top-24 left-1/2 z-[9999] -translate-x-1/2 animate-slide-down">
      <div className="border border-code-yellow bg-background px-6 py-4 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏆</span>
          <div>
            <div className="font-bold text-code-yellow">
              Achievement Unlocked!
            </div>
            <div className="text-sm text-muted-foreground">
              Konami Code Master
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slide-down {
          0% {
            transform: translate(-50%, -100%);
            opacity: 0;
          }
          10% {
            transform: translate(-50%, 0);
            opacity: 1;
          }
          90% {
            transform: translate(-50%, 0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -100%);
            opacity: 0;
          }
        }
        .animate-slide-down {
          animation: slide-down 5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export function EasterEggs() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);

  const handleKonami = useCallback(() => {
    setShowConfetti(true);
    setShowAchievement(true);
  }, []);

  const { reset } = useKonamiCode(handleKonami);

  const closeAchievement = useCallback(() => {
    setShowAchievement(false);
    setShowConfetti(false);
    // Reset after a delay to allow re-triggering
    setTimeout(reset, 1000);
  }, [reset]);

  return (
    <>
      {showConfetti && <Confetti />}
      {showAchievement && <AchievementToast onClose={closeAchievement} />}
    </>
  );
}
