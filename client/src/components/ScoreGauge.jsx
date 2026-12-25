export default function ScoreGauge({ score = 0, size = 150 }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  const color =
    safeScore >= 80
      ? "#34d399"
      : safeScore >= 60
        ? "#60a5fa"
        : safeScore >= 40
          ? "#fbbf24"
          : "#fb7185";

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="score-gauge" style={{ width: size }}>
      <svg viewBox="0 0 120 120" width={size} height={size}>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#253047"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="57" textAnchor="middle" className="gauge-number">
          {safeScore}
        </text>
        <text x="60" y="73" textAnchor="middle" className="gauge-label">
          OUT OF 100
        </text>
      </svg>
    </div>
  );
}
