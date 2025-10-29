import { type SentimentData } from "@shared/schema";

export function analyzeSentiment(text: string): SentimentData {
  const positiveWords = [
    "good", "great", "excellent", "amazing", "wonderful", "fantastic", "positive",
    "success", "breakthrough", "innovative", "revolutionary", "progress", "achievement",
    "beneficial", "improved", "promising", "hope", "optimistic", "victory"
  ];

  const negativeWords = [
    "bad", "terrible", "awful", "poor", "negative", "crisis", "disaster", "failure",
    "problem", "issue", "concern", "warning", "threat", "risk", "decline", "loss",
    "damage", "harm", "danger", "tragic", "unfortunate"
  ];

  const words = text.toLowerCase().split(/\s+/);
  let positiveCount = 0;
  let negativeCount = 0;

  words.forEach((word) => {
    const cleanWord = word.replace(/[^a-z]/g, "");
    if (positiveWords.some((pw) => cleanWord.includes(pw))) {
      positiveCount++;
    }
    if (negativeWords.some((nw) => cleanWord.includes(nw))) {
      negativeCount++;
    }
  });

  const total = Math.max(positiveCount + negativeCount, 1);
  const positive = (positiveCount / total) * 100;
  const negative = (negativeCount / total) * 100;
  const neutral = 100 - positive - negative;

  let overall: "positive" | "neutral" | "negative" = "neutral";
  if (positive > negative && positive > 30) {
    overall = "positive";
  } else if (negative > positive && negative > 30) {
    overall = "negative";
  }

  return {
    positive: Math.round(positive),
    neutral: Math.round(neutral),
    negative: Math.round(negative),
    overall,
  };
}
