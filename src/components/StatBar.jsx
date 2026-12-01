export default function StatBar({ label, value, max = 160 }) {
  const percentage = (value / max) * 100;

  return (
    <div className="stat">
      <div className="stat-label">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="stat-track">
        <div className="stat-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
