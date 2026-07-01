import { motion } from "motion/react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import type { Lang, Translation } from "@/i18n/translations";
import { Send, Menu, X } from "lucide-react";
import { useState } from "react";
import { TELEGRAM_BOT_URL } from "@/lib/constants";

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function Navbar({ lang, setLang, t }: NavbarProps) {
  const scrolled = useScrollPosition(50);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, delay: 0.15 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
        scrolled
          ? "bg-[#0A0A0F]/88 backdrop-blur-2xl border-b border-white/[0.06]"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("bosh")}
          className="flex items-center gap-0 h-9 cursor-pointer"
        >
          <img src="/src/assets/logo-dark.svg" alt="NasiyaAI" className="h-9 w-auto" />
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {t.navLinks.map((link, i) => {
            const ids = ["mahsulot", "narxlar", "haqida", "aloqa"];
            return (
              <button
                key={link}
                onClick={() => scrollTo(ids[i])}
                className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200 font-medium cursor-pointer"
              >
                {link}
              </button>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/[0.06] rounded-full px-1.5 py-1 border border-white/[0.08]">
            {(["UZ", "RU", "EN"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                  lang === l
                    ? "bg-amber-500/20 text-amber-400"
                    : "text-white/35 hover:text-white/65"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-black text-sm font-bold hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-200 hover:scale-105"
          >
            <Send className="w-3.5 h-3.5" strokeWidth={2.5} />
            {t.navCta}
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white/70 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-white/[0.06] bg-[#0A0A0F]/95 backdrop-blur-xl"
        >
          <div className="px-6 py-4 flex flex-col gap-3">
            {t.navLinks.map((link, i) => {
              const ids = ["mahsulot", "narxlar", "haqida", "aloqa"];
              return (
                <button
                  key={link}
                  onClick={() => {
                    scrollTo(ids[i]);
                    setMobileOpen(false);
                  }}
                  className="text-sm text-white/50 hover:text-white/80 transition-colors py-2 text-left cursor-pointer"
                >
                  {link}
                </button>
              );
            })}
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-black text-sm font-bold mt-2"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={2.5} />
              {t.navCta}
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
