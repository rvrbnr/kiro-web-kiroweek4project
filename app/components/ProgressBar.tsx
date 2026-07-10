interface ProgressBarProps {
  percentage: number;
  label?: string;
}

export default function ProgressBar({ percentage, label }: ProgressBarProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  // Generate constellation dots along the track
  const dotCount = 10;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const position = ((i + 1) / (dotCount + 1)) * 100;
    const isLit = position <= clampedPercentage;
    return { position, isLit };
  });

  return (
    <div className="w-full">
      {label && (
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className="text-sm font-semibold text-accent-cyan">
            {Math.round(clampedPercentage)}%
          </span>
        </div>
      )}
      <div className="relative">
        {/* Track */}
        <div
          className="h-3 w-full overflow-hidden rounded-full bg-background-secondary border border-card-border"
          role="progressbar"
          aria-valuenow={Math.round(clampedPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label || "Progress"}
        >
          {/* Filled portion with gradient and glow */}
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan transition-all duration-700 ease-out"
            style={{
              width: `${clampedPercentage}%`,
              boxShadow: clampedPercentage > 0
                ? "0 0 8px rgba(0, 212, 255, 0.5), 0 0 16px rgba(74, 144, 217, 0.3)"
                : "none",
            }}
          />
        </div>

        {/* Constellation dots */}
        <div className="absolute inset-0 overflow-hidden flex items-center pointer-events-none" aria-hidden="true">
          {dots.map((dot, i) => (
            <div
              key={i}
              className={`absolute h-2 w-2 rounded-full transition-all duration-500 ${
                dot.isLit
                  ? "bg-accent-cyan shadow-[0_0_6px_rgba(0,212,255,0.8)]"
                  : "bg-muted/30"
              }`}
              style={{ left: `${dot.position}%`, transform: "translateX(-50%)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
