const rules = [
  {
    pattern: /\beval\s*\(/g,
    severity: "critical",
    title: "Dynamic code execution",
    message: "Avoid eval() because it can execute untrusted code.",
  },
  {
    pattern: /innerHTML\s*=/g,
    severity: "high",
    title: "Potential unsafe HTML injection",
    message: "Review innerHTML usage and sanitize untrusted content.",
  },
  {
    pattern: /https?:\/\/[^/\s]+/g,
    severity: "info",
    title: "Hardcoded URL",
    message: "Check whether this URL should be configurable.",
  },
  {
    pattern: /\b(password|api_key|secret)\s*[:=]\s*["'][^"']+["']/gi,
    severity: "critical",
    title: "Possible hardcoded secret",
    message: "Move secrets to environment variables.",
  },
];

export function analyzeSecurity(source = "") {
  const findings = [];
  const lines = source.split(/\r?\n/);

  lines.forEach((line, index) => {
    for (const rule of rules) {
      rule.pattern.lastIndex = 0;

      if (rule.pattern.test(line)) {
        findings.push({
          severity: rule.severity,
          title: rule.title,
          message: rule.message,
          line: index + 1,
          source: "security-analyzer",
        });
      }
    }
  });

  return findings;
}
