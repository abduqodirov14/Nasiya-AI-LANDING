import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/i18n/translations";
import { translations } from "@/i18n/translations";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundMusic } from "@/components/layout/BackgroundMusic";
import { HeroSection } from "@/components/sections/Hero";
import { ProblemSection } from "@/components/sections/Problem";
import { HowItWorksSection } from "@/components/sections/HowItWorks";
import { FeaturesSection } from "@/components/sections/Features";
import { RiskSection } from "@/components/sections/Risk";
import { StatsSection } from "@/components/sections/Stats";
import { CTASection } from "@/components/sections/CTA";

export default function App() {
  const [lang, setLang] = useState<Lang>("UZ");
  const [loaded, setLoaded] = useState(false);
  const t = translations[lang];

  return (
    <div
      className="min-h-screen bg-[#0A0A0F] text-white overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <AnimatePresence>
        {!loaded && <LoadingScreen key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Navbar lang={lang} setLang={setLang} t={t} />
          <main>
            <HeroSection lang={lang} t={t} />
            <ProblemSection t={t} />
            <HowItWorksSection t={t} />
            <FeaturesSection t={t} />
            <RiskSection t={t} />
            <StatsSection t={t} />
            <CTASection t={t} />
          </main>
          <Footer lang={lang} setLang={setLang} t={t} />
          <BackgroundMusic />
        </motion.div>
      )}
    </div>
  );
}
