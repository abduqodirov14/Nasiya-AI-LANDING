import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { WaveformBars } from "@/components/ui/WaveformBars";
import { stepIcons } from "@/components/ui/StepIcons";

const WAVE_CONNECTOR = [
  14, 28, 20, 38, 22, 44, 18, 36, 26, 14, 22, 32, 18, 26, 14, 20, 34, 24,
  30, 16, 28, 20, 36, 18,
];

interface HowItWorksProps {
  t: Translation;
}

export function HowItWorksSection({ t }: HowItWorksProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="haqida" ref={ref} className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-cyan-500/4 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <SectionBadge>{t.stepsBadge}</SectionBadge>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.stepsH2}
          </h2>
        </motion.div>

        {/* Waveform connector */}
        <div className="hidden lg:flex items-center justify-center mb-10 px-16">
          <div className="flex items-end gap-[2px] w-full opacity-30">
            {WAVE_CONNECTOR.slice(0, 40).map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-gradient-to-t from-amber-500/50 to-cyan-400/50"
                style={{ height: `${Math.round(h * 0.25)}px` }}
              />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {t.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.15 }}
            >
              <GlassCard className="p-8 flex flex-col gap-5 h-full group hover:border-white/[0.14] transition-colors duration-300">
                <div className="flex items-start justify-between">
                  <span className="text-6xl font-extrabold text-white/[0.05] group-hover:text-white/[0.09] transition-colors duration-300 leading-none">
                    {step.n}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/15 to-cyan-500/15 border border-white/[0.08] flex items-center justify-center">
                    {stepIcons[i]}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2.5">
                    {step.h}
                  </h3>
                  <p className="text-white/38 leading-relaxed text-[15px]">
                    {step.p}
                  </p>
                </div>
                <div className="mt-auto">
                  <WaveformBars count={7} className="h-3 opacity-25" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
