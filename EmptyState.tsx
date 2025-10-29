import { Newspaper, Search, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  type: "no-news" | "no-results" | "error";
  message?: string;
  onAction?: () => void;
  actionLabel?: string;
}

export function EmptyState({ type, message, onAction, actionLabel }: EmptyStateProps) {
  const config = {
    "no-news": {
      icon: Newspaper,
      title: "No news available",
      description: message || "Try adjusting your preferences or check back later for updates.",
    },
    "no-results": {
      icon: Search,
      title: "No results found",
      description: message || "Try different keywords or browse by category.",
    },
    "error": {
      icon: Inbox,
      title: "Something went wrong",
      description: message || "We're having trouble loading news. Please try again.",
    },
  };

  const { icon: Icon, title, description } = config[type];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center" data-testid={`empty-state-${type}`}>
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{description}</p>
      {onAction && actionLabel && (
        <Button onClick={onAction} data-testid="button-empty-action">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
