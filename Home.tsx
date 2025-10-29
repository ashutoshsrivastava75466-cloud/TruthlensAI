import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type NewsArticle, type ArticleAnalysis } from "@shared/schema";
import { NewsCard } from "@/components/NewsCard";
import { AnalyticsOverlay } from "@/components/AnalyticsOverlay";
import { DetailView } from "@/components/DetailView";
import { LoadingGrid } from "@/components/LoadingCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export default function Home() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ArticleAnalysis | null>(null);

  const { data: articles, isLoading, error, refetch } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const handleShowAnalytics = async (article: NewsArticle) => {
    setSelectedArticle(article);
    
    try {
      const response = await fetch(`/api/analysis/${article.id}`);
      const analysis = await response.json();
      setCurrentAnalysis(analysis);
      setShowAnalytics(true);
    } catch (err) {
      console.error("Failed to load analysis:", err);
    }
  };

  const handleShowDetail = async (article: NewsArticle) => {
    setSelectedArticle(article);
    
    try {
      const response = await fetch(`/api/analysis/${article.id}`);
      const analysis = await response.json();
      setCurrentAnalysis(analysis);
      setShowDetail(true);
    } catch (err) {
      console.error("Failed to load analysis:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto p-4 pt-6">
          <LoadingGrid />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <EmptyState
          type="error"
          message="Failed to load news articles. Please try again."
          onAction={() => refetch()}
          actionLabel="Retry"
        />
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <EmptyState
          type="no-news"
          onAction={() => refetch()}
          actionLabel="Refresh"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div className="flex items-center justify-between py-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Latest News</h2>
            <p className="text-sm text-muted-foreground">Multi-source verified coverage</p>
          </div>
          <Button
            size="icon"
            variant="outline"
            onClick={() => refetch()}
            data-testid="button-refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-6">
          {articles.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              onExpand={() => handleShowDetail(article)}
              onSwipeUp={() => handleShowAnalytics(article)}
            />
          ))}
        </div>
      </div>

      {selectedArticle && currentAnalysis && (
        <>
          <AnalyticsOverlay
            analysis={currentAnalysis}
            isOpen={showAnalytics}
            onClose={() => setShowAnalytics(false)}
          />
          <DetailView
            article={selectedArticle}
            analysis={currentAnalysis}
            isOpen={showDetail}
            onClose={() => setShowDetail(false)}
          />
        </>
      )}
    </div>
  );
}
