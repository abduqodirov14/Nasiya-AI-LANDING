import { motion } from "motion/react";
import type { Lang, Translation } from "@/i18n/translations";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { WaveformBars } from "@/components/ui/WaveformBars";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Send, ChevronDown } from "lucide-react";
import { TELEGRAM_BOT_URL } from "@/lib/constants";

interface HeroProps {
  lang: Lang;
  t: Translation;
}

export function HeroSection({ lang, t }: HeroProps) {
  return (
    <section id="bosh" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.04, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/5 w-[500px] h-[500px] rounded-full bg-amber-500 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full bg-cyan-500 blur-[100px]"
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
        {/* Text */}
        <div className="flex flex-col items-start gap-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <SectionBadge>{t.heroBadge}</SectionBadge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.04] tracking-tight text-white"
          >
            {t.heroH1}
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #F59E0B, #FCD34D 40%, #06B6D4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t.heroH1b}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="text-lg text-white/45 leading-relaxed max-w-[420px]"
          >
            {t.heroSub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <motion.a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 40px rgba(245,158,11,0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-black font-bold text-base shadow-lg shadow-amber-500/25 transition-shadow group"
            >
              <Send
                className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                strokeWidth={2.5}
              />
              {t.heroBtn}
            </motion.a>

            <div className="flex items-center gap-3">
              <WaveformBars count={9} className="h-5 opacity-70" />
              <span className="text-sm text-white/28">{t.heroBtnSub}</span>
            </div>
          </motion.div>
        </div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.75,
            delay: 0.25,
            ease: [0.34, 1.2, 0.64, 1],
          }}
          className="flex items-center justify-center"
        >
          <PhoneMockup lang={lang} />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <ChevronDown className="w-4 h-4 text-white/15" />
        <ChevronDown className="w-3 h-3 text-white/10 -mt-2" />
      </div>
    </section>
  );
}
