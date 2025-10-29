import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Clock, Bookmark, ChevronUp, ExternalLink } from "lucide-react";
import { type NewsArticle } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";

interface NewsCardProps {
  article: NewsArticle;
  onExpand: () => void;
  onSwipeUp?: () => void;
  className?: string;
}

export function NewsCard({ article, onExpand, onSwipeUp, className = "" }: NewsCardProps) {
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleSwipeUp = () => {
    setShowAnalytics(true);
    onSwipeUp?.();
  };

  return (
    <motion.div
      className={`relative ${className}`}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.1}
      onDragEnd={(_, info) => {
        if (info.offset.y < -80) {
          handleSwipeUp();
        }
      }}
      data-testid={`card-news-${article.id}`}
    >
      <Card className="overflow-hidden hover-elevate active-elevate-2 transition-shadow duration-200">
        {article.imageUrl && (
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
              loading="lazy"
              data-testid="img-article"
            />
            <div className="absolute top-2 left-2">
              <Badge variant="secondary" className="backdrop-blur-md bg-background/80" data-testid="badge-source">
                {article.sourceName}
              </Badge>
            </div>
            {article.category && (
              <div className="absolute top-2 right-2">
                <Badge variant="outline" className="backdrop-blur-md bg-background/60" data-testid="badge-category">
                  {article.category}
                </Badge>
              </div>
            )}
          </div>
        )}

        <div className="p-4 space-y-3">
          <h2 className="text-xl font-bold text-foreground line-clamp-2 leading-tight" data-testid="text-headline">
            {article.title}
          </h2>

          <p className="text-sm text-foreground/90 line-clamp-3 leading-relaxed" data-testid="text-summary">
            {article.summary}
          </p>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span data-testid="text-timestamp">
                {formatDistanceToNow(new Date(article.pubDate), { addSuffix: true })}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                data-testid="button-bookmark"
              >
                <Bookmark className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={onExpand}
                className="gap-1.5"
                data-testid="button-expand"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Read More
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-center pt-2 border-t">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSwipeUp}
              className="w-full gap-2 text-muted-foreground hover:text-foreground"
              data-testid="button-analytics"
            >
              <ChevronUp className="w-4 h-4" />
              <span className="text-xs font-medium">Swipe up for Analytics</span>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
