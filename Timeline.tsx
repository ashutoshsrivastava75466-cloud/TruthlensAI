import { type TimelineEvent } from "@shared/schema";
import { Clock, AlertCircle, Newspaper, TrendingUp } from "lucide-react";
import { format } from "date-fns";

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export function Timeline({ events, className = "" }: TimelineProps) {
  const getEventIcon = (type: TimelineEvent["type"]) => {
    switch (type) {
      case "initial":
        return Newspaper;
      case "update":
        return TrendingUp;
      case "correction":
        return AlertCircle;
      case "gap":
        return Clock;
    }
  };

  const getEventColor = (type: TimelineEvent["type"]) => {
    switch (type) {
      case "initial":
        return "text-primary";
      case "update":
        return "text-chart-2";
      case "correction":
        return "text-chart-3";
      case "gap":
        return "text-muted-foreground";
    }
  };

  return (
    <div className={`space-y-4 ${className}`} data-testid="timeline">
      {events.map((event, index) => {
        const Icon = getEventIcon(event.type);
        const color = getEventColor(event.type);
        const isLast = index === events.length - 1;
        const isGap = event.type === "gap";

        return (
          <div key={index} className="flex gap-4 relative" data-testid={`timeline-event-${index}`}>
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full bg-card border-2 flex items-center justify-center ${color} flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              {!isLast && (
                <div className={`w-0.5 flex-1 mt-2 mb-2 ${isGap ? 'border-l-2 border-dashed border-muted' : 'bg-border'} min-h-8`} />
              )}
            </div>
            <div className="flex-1 pb-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground" data-testid={`text-event-${index}`}>
                    {event.event}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {event.sourceCount} {event.sourceCount === 1 ? "source" : "sources"}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap" data-testid={`text-timestamp-${index}`}>
                  {format(new Date(event.timestamp), "MMM d, h:mm a")}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
