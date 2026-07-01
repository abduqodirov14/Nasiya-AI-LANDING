import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const audio = new Audio("/bg-music.mp3");
    audio.loop = true;
    audio.volume = 0.15;
    audio.muted = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!started) {
      audio.play().catch(() => {});
      setStarted(true);
      setMuted(false);
      return;
    }

    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] backdrop-blur-xl flex items-center justify-center text-white/40 hover:text-white/70 hover:bg-white/[0.1] transition-all duration-200 cursor-pointer"
      title={muted ? "Musiqa yoqish" : "Musiqa o'chirish"}
    >
      {muted ? (
        <VolumeX className="w-4 h-4" strokeWidth={1.5} />
      ) : (
        <Volume2 className="w-4 h-4" strokeWidth={1.5} />
      )}
    </button>
  );
}
