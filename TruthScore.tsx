import { Progress } from "@/components/ui/progress";

interface TruthScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function TruthScore({ score, size = "md", showLabel = true, className = "" }: TruthScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 75) return "truth-high";
    if (score >= 50) return "truth-medium";
    return "truth-low";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 75) return "High Credibility";
    if (score >= 50) return "Mixed Credibility";
    return "Low Credibility";
  };

  const sizeClasses = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-5xl",
  };

  const color = getScoreColor(score);

  return (
    <div className={`flex flex-col gap-2 ${className}`} data-testid="truth-score">
      <div className="flex items-baseline gap-2">
        <span className={`font-mono font-bold text-${color} ${sizeClasses[size]}`} data-testid="text-score-value">
          {Math.round(score)}
        </span>
        <span className="text-sm text-muted-foreground font-medium">/ 100</span>
      </div>
      {showLabel && (
        <div className="flex items-center gap-2">
          <Progress value={score} className="h-1.5 flex-1" data-testid="progress-truth-score" />
          <span className={`text-xs font-medium text-${color}`} data-testid="text-score-label">
            {getScoreLabel(score)}
          </span>
        </div>
      )}
    </div>
  );
}
