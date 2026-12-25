import { TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
}) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <div className={`stat-icon ${color}`}>
          {Icon ? <Icon size={21} /> : <TrendingUp size={21} />}
        </div>
        <span className="stat-subtitle">{subtitle}</span>
      </div>

      <p className="stat-title">{title}</p>
      <h2 className="stat-value">{value ?? 0}</h2>
    </article>
  );
}
