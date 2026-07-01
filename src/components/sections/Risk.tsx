import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Translation } from "@/i18n/translations";
import { SectionBadge } from "@/components/ui/SectionBadge";
import {
  User,
  UserRound,
  Wrench,
  ChefHat,
  Briefcase,
  Sprout,
} from "lucide-react";

const riskCustomers = [
  {
    name: "Alijon T.",
    amount: "50,000",
    days: "Jun 15",
    risk: "low" as const,
    Icon: User,
  },
  {
    name: "Bobur M.",
    amount: "120,000",
    days: "Jun 18",
    risk: "medium" as const,
    Icon: Sprout,
  },
  {
    name: "Dilnoza R.",
    amount: "30,000",
    days: "Jun 10",
    risk: "high" as const,
    Icon: Wrench,
  },
  {
    name: "Husan K.",
    amount: "80,000",
    days: "Jun 22",
    risk: "low" as const,
    Icon: ChefHat,
  },
  {
    name: "Malika S.",
    amount: "200,000",
    days: "Jun 20",
    risk: "medium" as const,
    Icon: Briefcase,
  },
  {
    name: "Nodir B.",
    amount: "65,000",
    days: "Jun 09",
    risk: "high" as const,
    Icon: UserRound,
  },
];

const riskConfig = {
  low: {
    border: "border-green-500/25",
    bg: "from-green-500/8 to-emerald-500/8",
    dot: "bg-green-400",
    label: "Low",
    bar: "bg-green-400",
    barW: "25%",
  },
  medium: {
    border: "border-amber-500/25",
    bg: "from-amber-500/8 to-yellow-500/8",
    dot: "bg-amber-400",
    label: "Med",
    bar: "bg-amber-400",
    barW: "60%",
  },
  high: {
    border: "border-red-500/25",
    bg: "from-red-500/8 to-rose-500/8",
    dot: "bg-red-400",
    label: "High",
    bar: "bg-red-400",
    barW: "88%",
  },
};

interface RiskProps {
  t: Translation;
}

export function RiskSection({ t }: RiskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/4 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <SectionBadge>{t.riskBadge}</SectionBadge>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.riskH2}
          </h2>
          <p className="text-white/38 max-w-md text-lg">{t.riskSub}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {riskCustomers.map((c, i) => {
            const cfg = riskConfig[c.risk];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 + i * 0.08 }}
              >
                  <div
                    className={`relative overflow-hidden rounded-2xl border ${cfg.border} bg-gradient-to-br ${cfg.bg} p-5 hover:scale-[1.02] transition-transform duration-200 cursor-default`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                        <c.Icon
                          className="w-5 h-5 text-white/50"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-white text-[15px] truncate">
                          {c.name}
                        </div>
                        <div className="text-xs text-white/38">
                          {c.amount} sum
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`text-xs font-bold ${
                            c.risk === "low"
                              ? "text-green-400"
                              : c.risk === "medium"
                                ? "text-amber-400"
                                : "text-red-400"
                          }`}
                        >
                          {cfg.label}
                        </span>
                        <div
                          className={`w-2 h-2 rounded-full ${cfg.dot}`}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-white/30">
                        Due: {c.days}
                      </span>
                      <span className="text-[10px] text-white/30">Risk</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${cfg.bar}`}
                        style={{ width: isInView ? cfg.barW : "0%" }}
                      />
                    </div>
                  </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-8 mt-10"
        >
          {[
            { label: "Low risk", cls: "bg-green-400" },
            { label: "Medium risk", cls: "bg-amber-400" },
            { label: "High risk", cls: "bg-red-400" },
          ].map(({ label, cls }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${cls}`} />
              <span className="text-sm text-white/28">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
