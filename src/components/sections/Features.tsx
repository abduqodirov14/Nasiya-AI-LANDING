import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { WaveformBars } from "@/components/ui/WaveformBars";
import {
  Mic,
  Users,
  ShieldAlert,
  Bell,
  ArrowRight,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const featureIcons = [Mic, Users, ShieldAlert, Bell];

const featureVisuals = [
  // Voice → Data
  <div key="f0" className="flex flex-col items-center gap-4">
    <WaveformBars count={14} className="h-10" />
    <div className="flex flex-col gap-1.5 w-full px-2">
      {[0.9, 0.65, 0.8].map((w, i) => (
        <div
          key={i}
          className="h-2 rounded-full bg-white/[0.07]"
          style={{ width: `${w * 100}%` }}
        />
      ))}
    </div>
  </div>,

  // Smart CRM
  <div key="f1" className="flex flex-col gap-2 w-full">
    {[
      {
        name: "Alijon T.",
        due: "Jun 15",
        risk: "text-green-400",
        bar: "w-1/4 bg-green-500",
      },
      {
        name: "Bobur M.",
        due: "Jun 18",
        risk: "text-amber-400",
        bar: "w-3/5 bg-amber-400",
      },
      {
        name: "Dilnoza R.",
        due: "Jun 10",
        risk: "text-red-400",
        bar: "w-[88%] bg-red-500",
      },
    ].map((c) => (
      <div
        key={c.name}
        className="bg-white/[0.04] rounded-xl px-3 py-2.5 flex items-center gap-2"
      >
        <div className="w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center text-[10px] text-white/50 font-bold">
          {c.name[0]}
        </div>
        <span className="text-[11px] text-white/65 flex-1 font-medium">
          {c.name}
        </span>
        <span className="text-[10px] text-white/30">{c.due}</span>
        <span className={`text-[10px] font-bold ${c.risk}`}>●</span>
      </div>
    ))}
  </div>,

  // AI Risk Score
  <div key="f2" className="flex flex-col items-center gap-4 w-full">
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/15 via-amber-500/15 to-green-500/15 border border-white/[0.08] flex items-center justify-center">
      <ShieldCheck className="w-7 h-7 text-amber-400/70" strokeWidth={1.5} />
    </div>
    <div className="flex items-center gap-2 w-full">
      {[
        { w: "bg-green-400", pct: "25%" },
        { w: "bg-amber-400", pct: "60%" },
        { w: "bg-red-400", pct: "88%" },
      ].map((b, i) => (
        <div key={i} className="flex-1 flex flex-col gap-1 items-center">
          <div className="h-12 bg-white/[0.05] rounded-md w-full flex flex-col justify-end overflow-hidden">
            <div className={`${b.w} rounded-md`} style={{ height: b.pct }} />
          </div>
          <div className="text-[9px] text-white/25">
            {["Low", "Med", "High"][i]}
          </div>
        </div>
      ))}
    </div>
  </div>,

  // Auto Reminder
  <div key="f3" className="flex flex-col items-center gap-4 w-full">
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-teal-500/15 border border-cyan-500/20 flex items-center justify-center">
      <Bell className="w-6 h-6 text-cyan-400/80" strokeWidth={1.5} />
    </div>
    <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 w-full text-center">
      <div className="text-[10px] text-cyan-400 font-semibold mb-1">
        Auto-sent to customer
      </div>
      <div className="text-[11px] text-white/40">
        📅 Jun 15 · 50,000 sum due today
      </div>
    </div>
  </div>,
];

interface FeaturesProps {
  t: Translation;
}

export function FeaturesSection({ t }: FeaturesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="mahsulot" ref={ref} className="relative py-28 px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-cyan-500/5 blur-[80px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <SectionBadge>Features</SectionBadge>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.featuresH2}{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #F59E0B, #06B6D4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.featuresH2b}
            </span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {t.features.map((feature, i) => {
            const FeatureIcon = featureIcons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08 + i * 0.1 }}
              >
                <GlassCard className="p-8 hover:border-white/[0.14] transition-colors duration-300">
                  <div
                    className={`flex flex-col md:flex-row gap-10 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex items-center gap-3 self-start">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/15 to-cyan-500/15 border border-white/[0.08] flex items-center justify-center">
                          <FeatureIcon
                            className="w-4.5 h-4.5 text-amber-400/70"
                            strokeWidth={1.5}
                          />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                          {feature.badge}
                        </span>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight">
                        {feature.h}
                      </h3>
                      <p className="text-white/42 leading-relaxed text-[16px]">
                        {feature.p}
                      </p>
                      <div className="flex items-center gap-2.5 mt-1">
                        <div className="h-[1px] w-6 bg-gradient-to-r from-amber-400 to-cyan-400" />
                        <span className="text-sm text-cyan-400 font-semibold">
                          {feature.tag}
                        </span>
                        <ArrowRight className="w-3 h-3 text-cyan-400/50" />
                      </div>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-full max-w-[240px] min-h-[160px] bg-white/[0.025] rounded-2xl border border-white/[0.07] p-5 flex flex-col items-center justify-center">
                        {featureVisuals[i]}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
