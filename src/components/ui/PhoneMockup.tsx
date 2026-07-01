import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import type { Lang } from "@/i18n/translations";
import { WaveformBars } from "./WaveformBars";

interface PhoneMockupProps {
  lang: Lang;
}

const chatMessages = {
  UZ: {
    voice: "0:06",
    line1: "Alijon 50,000 so'm oldi",
    line2: "2 haftadan keyin qaytaradi",
    confirm: "✅ Qayd etildi · Muddat: 15-iyun",
  },
  RU: {
    voice: "0:06",
    line1: "Алижон взял 50 000 сум",
    line2: "Вернёт через 2 недели",
    confirm: "✅ Записано · Срок: 15 июня",
  },
  EN: {
    voice: "0:06",
    line1: "Aljon took 50,000 sum",
    line2: "Will repay in 2 weeks",
    confirm: "✅ Logged · Due: Jun 15",
  },
};

export function PhoneMockup({ lang }: PhoneMockupProps) {
  const phoneRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(mouseX, { stiffness: 70, damping: 22 });
  const rotateX = useSpring(mouseY, { stiffness: 70, damping: 22 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!phoneRef.current) return;
      const rect = phoneRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      mouseX.set(((e.clientX - cx) / rect.width) * 18);
      mouseY.set(-((e.clientY - cy) / rect.height) * 12);
    };
    const handleLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  const chat = chatMessages[lang];

  return (
    <div
      ref={phoneRef}
      className="relative flex items-center justify-center select-none py-8"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 rounded-full bg-amber-500/8 blur-[80px]" />
        <div className="absolute w-56 h-56 rounded-full bg-cyan-500/10 blur-[60px] translate-x-16 translate-y-8" />
      </div>

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative z-10"
      >
        {/* Phone shell */}
        <div className="w-[268px] h-[540px] rounded-[44px] bg-[#0E0E18] border border-white/[0.14] shadow-[0_40px_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2 flex-shrink-0">
            <span className="text-[11px] font-semibold text-white/50">
              9:41
            </span>
            <div className="w-20 h-[18px] bg-black rounded-full" />
            <div className="flex items-center gap-1.5">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <rect x="0" y="3" width="3" height="7" rx="0.5" fill="rgba(255,255,255,0.4)" />
                <rect x="4" y="2" width="3" height="8" rx="0.5" fill="rgba(255,255,255,0.6)" />
                <rect x="8" y="1" width="3" height="9" rx="0.5" fill="rgba(255,255,255,0.8)" />
                <rect x="12" y="0" width="2" height="10" rx="0.5" fill="white" />
              </svg>
            </div>
          </div>

          {/* Telegram header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-cyan-400/60 mr-1" />
            <div className="w-9 h-9 rounded-full bg-[#0E0E18] border border-white/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img src="/src/assets/logo-mark.svg" alt="N" className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold text-white">
                NasiyaAI Bot
              </div>
              <div className="text-[10px] text-cyan-400">online</div>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="4" r="1.5" fill="rgba(255,255,255,0.3)" />
              <circle cx="9" cy="9" r="1.5" fill="rgba(255,255,255,0.3)" />
              <circle cx="9" cy="14" r="1.5" fill="rgba(255,255,255,0.3)" />
            </svg>
          </div>

          {/* Chat area */}
          <div className="flex-1 overflow-hidden flex flex-col gap-3 p-4 pt-5">
            {/* Voice message (user) */}
            <motion.div
              className="flex justify-end"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="bg-amber-500/20 border border-amber-500/20 rounded-2xl rounded-tr-[6px] px-3 py-2.5 max-w-[80%]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500/40 flex items-center justify-center flex-shrink-0">
                    <svg width="9" height="11" viewBox="0 0 9 11" fill="none">
                      <polygon points="1,0.5 8.5,5.5 1,10.5" fill="#F59E0B" />
                    </svg>
                  </div>
                  <WaveformBars count={8} className="h-5" />
                  <span className="text-[10px] text-amber-400/60 ml-1">
                    {chat.voice}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* AI response */}
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
            >
              <div className="bg-white/[0.06] border border-white/[0.08] rounded-2xl rounded-tl-[6px] px-3.5 py-2.5 max-w-[85%]">
                <p className="text-[12px] text-white/80 leading-snug">
                  {chat.line1}
                </p>
                <p className="text-[11px] text-white/50 leading-snug mt-0.5">
                  {chat.line2}
                </p>
              </div>
            </motion.div>

            {/* Confirmation */}
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 rounded-2xl rounded-tl-[6px] px-3.5 py-2.5 max-w-[92%]">
                <p className="text-[11px] text-cyan-300 font-medium leading-snug">
                  {chat.confirm}
                </p>
              </div>
            </motion.div>

            {/* Risk mini-card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 mt-1"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                  Risk Score
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-[10px] text-green-400 font-semibold">
                    Low
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i <= 1 ? "bg-green-500" : "bg-white/[0.08]"}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Input bar */}
          <div className="px-3 py-3 border-t border-white/[0.06] flex-shrink-0 bg-[#0C0C15]">
            <div className="flex items-center gap-2 bg-white/[0.06] rounded-full px-4 py-2.5">
              <span className="text-[11px] text-white/25 flex-1">
                Message NasiyaAI...
              </span>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <circle cx="5" cy="4" r="2.5" fill="white" />
                  <path d="M1 9c0-2.209 1.791-4 4-4s4 1.791 4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient glow on phone */}
        <div className="absolute inset-0 rounded-[44px] bg-gradient-to-br from-amber-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
      </motion.div>
    </div>
  );
}
