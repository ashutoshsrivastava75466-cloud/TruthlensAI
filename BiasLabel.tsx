import { Badge } from "@/components/ui/badge";
import { type BiasLabel as BiasType } from "@shared/schema";

interface BiasLabelProps {
  bias: BiasType;
  className?: string;
}

export function BiasLabel({ bias, className = "" }: BiasLabelProps) {
  const biasConfig = {
    "left-leaning": {
      label: "Left",
      className: "bg-bias-left/10 text-bias-left border-bias-left/20",
    },
    "center": {
      label: "Center",
      className: "bg-bias-center/10 text-bias-center border-bias-center/20",
    },
    "right-leaning": {
      label: "Right",
      className: "bg-bias-right/10 text-bias-right border-bias-right/20",
    },
    "unbiased": {
      label: "Unbiased",
      className: "bg-muted text-muted-foreground border-border",
    },
  };

  const config = biasConfig[bias];

  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium border ${config.className} ${className}`}
      data-testid={`badge-bias-${bias}`}
    >
      {config.label}
    </Badge>
  );
}
