import type { Lang, Translation } from "@/i18n/translations";
import { WaveformBars } from "@/components/ui/WaveformBars";
import { Send, Camera, Mail, Phone, MessageCircle, ArrowUp } from "lucide-react";

interface FooterProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const socialLinks = [
  { label: "Telegram", icon: Send, href: "#" },
  { label: "Instagram", icon: Camera, href: "#" },
];

const contactIcons: Record<string, typeof Mail> = {
  Telegram: Send,
  Instagram: Camera,
  Email: Mail,
  Phone: Phone,
  Yordam: MessageCircle,
  Support: MessageCircle,
  Поддержка: MessageCircle,
};

export function Footer({ lang, setLang, t }: FooterProps) {
  return (
    <footer className="relative border-t border-white/[0.06] pt-16 pb-10 px-6">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 via-50% to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-14">
          <div className="flex flex-col gap-5">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 self-start group cursor-pointer"
            >
              <img
                src="/src/assets/logo-dark.svg"
                alt="NasiyaAI"
                className="h-8 w-auto"
              />
              <ArrowUp className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors" />
            </button>
            <p className="text-sm text-white/28 leading-relaxed">
              {t.footerTag}
            </p>
            <WaveformBars count={10} className="h-4 opacity-30" />
            <div className="flex items-center gap-2.5 mt-1">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  title={label}
                  className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/35 hover:text-white/75 hover:border-white/20 hover:bg-white/[0.1] transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {t.footerCols.map((col) => (
            <div key={col.h} className="flex flex-col gap-5">
              <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest">
                {col.h}
              </h4>
              <ul className="space-y-3">
                {col.l.map((link) => {
                  const IconComp = contactIcons[link];
                  return (
                    <li key={link}>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-sm text-white/28 hover:text-white/65 transition-colors duration-200 group"
                      >
                        {IconComp && (
                          <IconComp className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-amber-400/70" />
                        )}
                        {link}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-5">
          <span className="text-sm text-white/18">{t.copy}</span>
          <div className="flex items-center gap-1 bg-white/[0.04] rounded-full px-1.5 py-1 border border-white/[0.06]">
            {(["UZ", "RU", "EN"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                  lang === l
                    ? "bg-amber-500/20 text-amber-400"
                    : "text-white/28 hover:text-white/55"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
