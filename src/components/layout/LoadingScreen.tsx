import { useEffect } from "react";
import { motion } from "motion/react";
import { WaveformBars } from "@/components/ui/WaveformBars";

interface LoadingScreenProps {
  onDone: () => void;
}

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0F]"
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="flex flex-col items-center gap-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.65,
            delay: 0.1,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="flex flex-col items-center gap-2"
        >
          <img
            src="/src/assets/logo-full.svg"
            alt="NasiyaAI"
            className="w-56 h-auto mb-2"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <WaveformBars count={20} className="h-12" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ delay: 0.6 }}
          className="text-sm text-white tracking-widest uppercase"
        >
          AI · Voice · Nasiya
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
