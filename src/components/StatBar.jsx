export default function StatBar({ label, value, max = 160 }) {
  const segments = 20;
  const segmentWidth = 8;
  const gap = 1.5;
  const barHeight = 14;

  const chartWidth = segments * segmentWidth + (segments - 1) * gap;

  const filledSegments = (value / max) * segments;

  return (
    <div className="stat">
      <div className="stat-heading">
        <span className="stat-name">{label}</span>
        <span className="stat-value">{value}</span>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${barHeight}`}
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
                height={barHeight}
                fill="currentColor"
                opacity="0.15"
              />

              <rect
                x={x}
                y="0"
                width={segmentWidth * fill}
                height={barHeight}
                fill="currentColor"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
