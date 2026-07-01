import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { WaveformBars } from "@/components/ui/WaveformBars";
import { Store, FileText, Bell, Star } from "lucide-react";

const statIcons = [Store, FileText, Bell, Star];

interface StatsProps {
  t: Translation;
}

export function StatsSection({ t }: StatsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="narxlar" ref={ref} className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <SectionBadge>{t.statsBadge}</SectionBadge>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.statsH2}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {t.stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.1 }}
              >
                <GlassCard className="p-8 text-center flex flex-col items-center gap-3 hover:border-white/[0.14] transition-colors duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/15 to-cyan-500/15 border border-white/[0.08] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 text-amber-400/70" strokeWidth={1.5} />
                  </div>
                  <div
                    className="text-4xl lg:text-5xl font-extrabold tabular-nums"
                    style={{
                      background:
                        "linear-gradient(135deg, #F59E0B, #FCD34D 50%, #06B6D4)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    <AnimatedCounter
                      value={stat.v}
                      suffix={stat.s}
                      decimal={stat.d}
                    />
                  </div>
                  <div className="text-sm text-white/35 font-medium">
                    {stat.l}
                  </div>
                  <WaveformBars
                    count={6}
                    className="h-2.5 opacity-20 group-hover:opacity-35 transition-opacity"
                  />
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
