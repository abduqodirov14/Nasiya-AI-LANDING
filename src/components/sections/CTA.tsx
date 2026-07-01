import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { WaveformBars } from "@/components/ui/WaveformBars";
import { Send, ArrowRight } from "lucide-react";
import { TELEGRAM_BOT_URL } from "@/lib/constants";

interface CTAProps {
  t: Translation;
}

export function CTASection({ t }: CTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="aloqa" ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 blur-[100px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 blur-[80px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-10 text-center"
        >
          <div>
            <h2 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] mb-4">
              <span className="text-white">{t.ctaH2} </span>
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F59E0B, #FCD34D 40%, #06B6D4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {t.ctaH2b}
              </span>
            </h2>
            <p className="text-white/40 text-lg max-w-md mx-auto leading-relaxed">
              {t.ctaSub}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 40px rgba(245,158,11,0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              initial={{ boxShadow: "0 0 0 0 rgba(245,158,11,0)" }}
              animate={{ boxShadow: "0 0 25px 5px rgba(245,158,11,0.2)" }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-black font-extrabold text-lg shadow-xl shadow-amber-500/30 group"
            >
              <Send
                className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                strokeWidth={2.5}
              />
              {t.ctaBtn}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.a>
            <span className="text-white/25 text-sm font-medium">
              {t.ctaBtnSub}
            </span>
          </div>

          <WaveformBars count={22} className="h-8 opacity-15" />
        </motion.div>
      </div>
    </section>
  );
}
