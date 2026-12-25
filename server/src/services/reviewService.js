import { analyzeCode } from "./analyzer.js";
import { analyzeComplexity } from "./complexityAnalyzer.js";
import { analyzeSecurity } from "./securityAnalyzer.js";
import { calculateScore, getScoreLabel } from "./scoreService.js";

export function prepareReview(source, language = "javascript") {
  if (typeof source !== "string" || !source.trim()) {
    throw new Error("Source code cannot be empty.");
  }

  if (source.length > 30000) {
    throw new Error("Source code exceeds the 30,000 character limit.");
  }

  const staticFindings = analyzeCode(source, language);
  const securityFindings = analyzeSecurity(source);
  const complexity = analyzeComplexity(source);

  const allFindings = [
    ...(Array.isArray(staticFindings) ? staticFindings : []),
    ...securityFindings,
  ];

  const score = calculateScore(allFindings);

  return {
    staticFindings: allFindings,
    complexity,
    score,
    scoreLabel: getScoreLabel(score),
    summary: `${allFindings.length} issue(s) detected. Code quality: ${getScoreLabel(score)}.`,
  };
}
