export function analyzeComplexity(source = "") {
  const lines = source.split(/\r?\n/);
  const nonEmptyLines = lines.filter((line) => line.trim());

  const decisionPattern = /\b(if|else\s+if|for|while|case|catch)\b|&&|\|\||\?/g;

  let decisions = 0;
  let maxLineLength = 0;

  for (const line of lines) {
    const matches = line.match(decisionPattern);
    decisions += matches ? matches.length : 0;
    maxLineLength = Math.max(maxLineLength, line.length);
  }

  return {
    totalLines: lines.length,
    nonEmptyLines: nonEmptyLines.length,
    cyclomaticComplexityEstimate: decisions + 1,
    maxLineLength,
  };
}
