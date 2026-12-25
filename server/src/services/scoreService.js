const penalties = {
  critical: 25,
  high: 15,
  medium: 8,
  low: 3,
  info: 1,
};

export function calculateScore(findings = []) {
  const totalPenalty = findings.reduce((total, finding) => {
    const severity = String(finding.severity || "info").toLowerCase();
    return total + (penalties[severity] || 1);
  }, 0);

  return Math.max(0, Math.min(100, 100 - totalPenalty));
}

export function getScoreLabel(score) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Needs Improvement";
  if (score >= 40) return "Poor";
  return "Critical";
}
