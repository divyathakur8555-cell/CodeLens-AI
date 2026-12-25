export default function formatScore(value) {
  const score = Number(value);

  if (!Number.isFinite(score)) return "0/100";

  return `${Math.max(0, Math.min(100, Math.round(score))}/100`;
}