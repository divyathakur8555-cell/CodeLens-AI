// Static analysis only. Submitted code is never executed.

export function analyzeCode(code, language) {
  const lines = code.split(/\r?\n/);
  const findings = [];

  const addFinding = (
    severity,
    issue,
    explanation,
    suggested_fix,
    line_number,
  ) => {
    findings.push({
      severity,
      issue,
      explanation,
      suggested_fix,
      line_number,
    });
  };

  if (!code.trim()) {
    addFinding(
      "high",
      "Empty submission",
      "No source code was provided.",
      "Paste or upload source code.",
      1,
    );
  }

  if (["javascript", "typescript"].includes(language)) {
    const patterns = [
      {
        regex: /\bconsole\.(log|debug|info)\s*\(/g,
        severity: "low",
        issue: "Debug logging",
        explanation:
          "Debug output may expose internal information or clutter production logs.",
        fix: "Remove unnecessary logs or use a configured logger.",
      },
      {
        regex: /\beval\s*\(/g,
        severity: "critical",
        issue: "Dynamic code execution",
        explanation:
          "eval() can execute dynamically supplied code and create security risks.",
        fix: "Avoid eval() and use explicit parsing or safe alternatives.",
      },
      {
        regex: /\bdebugger\s*;?/g,
        severity: "low",
        issue: "Debugger statement",
        explanation:
          "Debugger statements can interrupt execution during debugging.",
        fix: "Remove debugger statements before production.",
      },
    ];

    for (const pattern of patterns) {
      for (const match of code.matchAll(pattern.regex)) {
        const line = code.slice(0, match.index).split("\n").length;

        addFinding(
          pattern.severity,
          pattern.issue,
          pattern.explanation,
          pattern.fix,
          line,
        );
      }
    }

    for (const match of code.matchAll(/\b(TODO|FIXME)\b/g)) {
      const line = code.slice(0, match.index).split("\n").length;

      addFinding(
        "info",
        "Pending TODO or FIXME",
        "This marker may indicate unfinished work.",
        "Resolve the task or track it in your issue manager.",
        line,
      );
    }

    for (const match of code.matchAll(/==(?!=)|!=(?!=)/g)) {
      const line = code.slice(0, match.index).split("\n").length;

      addFinding(
        "low",
        "Loose equality comparison",
        "Loose equality may cause unexpected type coercion.",
        "Consider using strict equality (=== or !==) when appropriate.",
        line,
      );
    }
  }

  lines.forEach((line, index) => {
    if (line.length > 120) {
      addFinding(
        "low",
        "Long line",
        "This line exceeds 120 characters and may be difficult to read.",
        "Break the expression into smaller, readable sections.",
        index + 1,
      );
    }
  });

  const nonEmptyLines = lines.filter((line) => line.trim()).length;
  const functionCount = (code.match(/\bfunction\b|=>/g) || []).length;
  const classCount = (code.match(/\bclass\s+/g) || []).length;

  const commentCount = (code.match(/\/\/|\/\*|\*\/|^\s*#/gm) || []).length;

  return {
    findings,
    metrics: {
      linesOfCode: nonEmptyLines,
      totalLines: lines.length,
      characters: code.length,
      functions: functionCount,
      classes: classCount,
      comments: commentCount,
      averageLineLength: nonEmptyLines
        ? Math.round(code.length / nonEmptyLines)
        : 0,
    },
  };
}
