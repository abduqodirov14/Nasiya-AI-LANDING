import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { WaveformBars } from "@/components/ui/WaveformBars";
import {
  X,
  BookX,
  Clock,
  EyeOff,
  AlertTriangle,
  ShieldCheck,
  Bell,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

interface ProblemProps {
  t: Translation;
}

const oldIcons = [BookX, Clock, EyeOff, AlertTriangle];
const newIcons = [ShieldCheck, Bell, BarChart3, CheckCircle2];

export function ProblemSection({ t }: ProblemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <SectionBadge>{t.probBadge}</SectionBadge>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.probH2}
          </h2>
          <p className="text-white/38 max-w-lg text-lg leading-relaxed">
            {t.probSub}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Old way */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <GlassCard className="p-8 h-full relative overflow-hidden border-red-500/10">
              <div className="absolute top-5 right-5">
                <span className="px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
                  {t.probOld}
                </span>
              </div>
              {/* Notebook sketch */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative w-36 h-44">
                  <div
                    className="absolute inset-0 rounded-lg overflow-hidden"
                    style={{
                      background: "#EDE8DA",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                    }}
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-7"
                      style={{
                        background: "#D8D0BA",
                        borderRight: "1px solid #C4BAA0",
                      }}
                    >
                      {[...Array(7)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
                          style={{
                            top: `${10 + i * 14}%`,
                            background: "#8A7A60",
                            border: "2px solid #70604A",
                          }}
                        />
                      ))}
                    </div>
                    <div className="ml-9 pt-4 pr-3 space-y-2.5">
                      {[0.9, 0.7, 0.85, 0.6, 0.75, 0.5, 0.8].map((w, i) => (
                        <div
                          key={i}
                          className="h-[2px] rounded-sm"
                          style={{
                            width: `${w * 100}%`,
                            background:
                              i === 3
                                ? "rgba(220,60,60,0.4)"
                                : "rgba(100,80,50,0.3)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-red-500/10">
                    <div className="w-14 h-14 rounded-full bg-red-500/15 border border-red-500/25 flex items-center justify-center">
                      <X className="w-6 h-6 text-red-400" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-3.5">
                {t.probOldItems.map((item, i) => {
                  const Icon = oldIcons[i];
                  return (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-white/45 text-[15px]"
                    >
                      <Icon className="w-4 h-4 text-red-400/60 flex-shrink-0" strokeWidth={2} />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.div>

          {/* New way */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassCard className="p-8 h-full relative overflow-hidden border-amber-500/10">
              <div className="absolute top-0 right-0 w-56 h-56 bg-amber-500/5 blur-2xl rounded-full pointer-events-none" />
              <div className="absolute top-5 right-5">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                  {t.probNew}
                </span>
              </div>
              {/* Mini app UI */}
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <div className="w-44 h-44 bg-[#0E0E18] rounded-2xl border border-white/[0.1] shadow-2xl p-3 flex flex-col gap-2">
                    <div className="flex items-center gap-2 pb-2 border-b border-white/[0.07]">
                      <div className="w-5 h-5 rounded-full bg-[#0A0A0F] border border-white/10 flex items-center justify-center overflow-hidden">
                        <img src="/src/assets/logo-mark.svg" alt="N" className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[9px] text-white font-semibold">
                        NasiyaAI
                      </span>
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400" />
                    </div>
                    {[
                      {
                        name: "Alijon",
                        amt: "50K",
                        clr: "text-green-400",
                        bg: "bg-green-400",
                      },
                      {
                        name: "Bobur",
                        amt: "120K",
                        clr: "text-amber-400",
                        bg: "bg-amber-400",
                      },
                      {
                        name: "Dilnoza",
                        amt: "30K",
                        clr: "text-red-400",
                        bg: "bg-red-400",
                      },
                    ].map((c) => (
                      <div
                        key={c.name}
                        className="bg-white/[0.04] rounded-lg px-2 py-1.5 flex items-center gap-1.5"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${c.bg}`} />
                        <span className="text-[8px] text-white/65 flex-1">
                          {c.name}
                        </span>
                        <span className={`text-[9px] font-bold ${c.clr}`}>
                          {c.amt}
                        </span>
                      </div>
                    ))}
                    <WaveformBars count={8} className="h-4 mt-auto opacity-60" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-xl shadow-amber-500/40">
                    <CheckCircle2 className="w-5 h-5 text-black" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
              <ul className="space-y-3.5">
                {t.probNewItems.map((item, i) => {
                  const Icon = newIcons[i];
                  return (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-white/65 text-[15px]"
                    >
                      <Icon className="w-4 h-4 text-amber-400/70 flex-shrink-0" strokeWidth={2} />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
