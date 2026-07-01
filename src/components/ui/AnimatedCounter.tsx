import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  decimal?: boolean;
}

export function AnimatedCounter({
  value,
  suffix,
  decimal,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const steps = 40;
    const duration = 1200;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setCount(
        decimal ? parseFloat(current.toFixed(1)) : Math.floor(current)
      );
      if (step >= steps) {
        setCount(value);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value, decimal]);

  return (
    <span ref={ref}>
      {decimal
        ? count.toFixed(1)
        : count >= 1000
          ? count.toLocaleString()
          : count}
      {suffix}
    </span>
  );
}
