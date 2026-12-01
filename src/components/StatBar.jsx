export default function StatBar({ label, value, max = 160 }) {
  const segments = 20;
  const segmentWidth = 8;
  const gap = 2;

  const filledSegments = (value / max) * segments;

  return (
    <div className="stat">
      <span className="stat-name">{label}</span>

      <svg
        viewBox="0 0 198 12"
        className="stat-chart"
        role="img"
        aria-label={`${label}: ${value} on a scale from 0 to ${max}`}
      >
        {Array.from({ length: segments }, (_, i) => {
          const fill = Math.max(0, Math.min(1, filledSegments - i));

          const x = i * (segmentWidth + gap);

          return (
            <g key={i}>
              <rect
                x={x}
                y="0"
                width={segmentWidth}
                height="12"
                fill="currentColor"
                opacity="0.15"
              />

              <rect
                x={x}
                y="0"
                width={segmentWidth * fill}
                height="12"
                fill="currentColor"
              />
            </g>
          );
        })}
      </svg>

      <span className="stat-value">{value}</span>
    </div>
  );
}
