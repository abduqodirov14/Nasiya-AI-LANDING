const WAVE_HEIGHTS = [
  14, 28, 20, 38, 22, 44, 18, 36, 26, 14, 22, 32, 18, 26, 14, 20, 34, 24,
  30, 16, 28, 20, 36, 18,
];

interface WaveformBarsProps {
  count?: number;
  className?: string;
}

export function WaveformBars({ count = 14, className = "" }: WaveformBarsProps) {
  return (
    <div className={`flex items-end gap-[3px] ${className}`}>
      {WAVE_HEIGHTS.slice(0, count).map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-amber-500/60 to-cyan-400/60"
          style={{ height: `${Math.round(h * 0.6)}px` }}
        />
      ))}
    </div>
  );
}
