export default function StatBar({ label, value }) {
  const percentage = (value / 160) * 100;

  return (
    <div className="stat">
      <div className="stat-heading">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="stat-track">
        <div className="stat-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
