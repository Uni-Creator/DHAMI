import { useEffect, useState } from "react";

const messages = [
  "Preparing the spices…",
  "Firing up the tandoor…",
  "Curating the ambiance…",
  "Serving authentic flavors…",
];

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 12 + 3, 100);
        setMessageIndex(Math.min(Math.floor(next / 25), messages.length - 1));
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 400);
          setTimeout(() => onComplete(), 1200);
        }
        return next;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Logo */}
        <h1 className="font-heading text-5xl font-bold tracking-widest sm:text-7xl">
          <span className="text-gold-gradient">DHAMI</span>
        </h1>
        <div className="gold-line w-24" />

        {/* Progress bar */}
        <div className="w-64 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-[2px] rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, hsl(var(--gold-dark)), hsl(var(--gold-light)))",
            }}
          />
        </div>

        {/* Message + percentage */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {messages[messageIndex]}
          </p>
          <p className="font-heading text-sm text-gold/70">
            {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
