import { SmilePlus, Minus, Frown } from "lucide-react";
import { type SentimentData } from "@shared/schema";
import { Progress } from "@/components/ui/progress";

interface SentimentChartProps {
  sentiment: SentimentData;
  showIcons?: boolean;
  className?: string;
}

export function SentimentChart({ sentiment, showIcons = true, className = "" }: SentimentChartProps) {
  const sentiments = [
    { key: "positive", value: sentiment.positive, icon: SmilePlus, color: "sentiment-positive", label: "Positive" },
    { key: "neutral", value: sentiment.neutral, icon: Minus, color: "sentiment-neutral", label: "Neutral" },
    { key: "negative", value: sentiment.negative, icon: Frown, color: "sentiment-negative", label: "Negative" },
  ];

  return (
    <div className={`space-y-3 ${className}`} data-testid="sentiment-chart">
      {sentiments.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.key} className="flex items-center gap-3" data-testid={`sentiment-${item.key}`}>
            {showIcons && (
              <Icon className={`w-4 h-4 text-${item.color} flex-shrink-0`} />
            )}
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium text-foreground">{item.label}</span>
                <span className="text-xs text-muted-foreground font-mono" data-testid={`text-${item.key}-value`}>
                  {Math.round(item.value)}%
                </span>
              </div>
              <Progress value={item.value} className="h-1.5" data-testid={`progress-${item.key}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
