export default function SeverityBadge({ severity = "medium" }) {
  const value = String(severity).toLowerCase();

  const allowed = ["critical", "high", "medium", "low", "info"];
  const safeValue = allowed.includes(value) ? value : "info";

  return (
    <span className={`severity-badge severity-${safeValue}`}>{safeValue}</span>
  );
}
