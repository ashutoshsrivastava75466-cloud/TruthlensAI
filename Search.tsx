import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type NewsArticle, type ArticleAnalysis, type NewsCategory } from "@shared/schema";
import { SearchBar } from "@/components/SearchBar";
import { NewsCard } from "@/components/NewsCard";
import { AnalyticsOverlay } from "@/components/AnalyticsOverlay";
import { DetailView } from "@/components/DetailView";
import { LoadingGrid } from "@/components/LoadingCard";
import { EmptyState } from "@/components/EmptyState";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ArticleAnalysis | null>(null);

  const queryParams = new URLSearchParams();
  if (searchQuery) queryParams.append("q", searchQuery);
  if (selectedCategory) queryParams.append("category", selectedCategory);

  const { data: articles, isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news", searchQuery, selectedCategory],
    queryFn: async () => {
      const url = queryParams.toString()
        ? `/api/news?${queryParams}`
        : "/api/news";
      const response = await fetch(url);
      return response.json();
    },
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

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div className="py-2">
          <h2 className="text-2xl font-bold text-foreground mb-1">Search News</h2>
          <p className="text-sm text-muted-foreground">Find stories by keyword or category</p>
        </div>

        <SearchBar
          onSearch={setSearchQuery}
          onCategorySelect={setSelectedCategory}
          selectedCategory={selectedCategory}
        />

        {isLoading ? (
          <LoadingGrid />
        ) : !articles || articles.length === 0 ? (
          <EmptyState
            type="no-results"
            message={
              searchQuery || selectedCategory
                ? "No articles match your search criteria."
                : "Start searching to find news articles."
            }
          />
        ) : (
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground" data-testid="text-results-count">
              Found {articles.length} {articles.length === 1 ? "article" : "articles"}
            </p>
            {articles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onExpand={() => handleShowDetail(article)}
                onSwipeUp={() => handleShowAnalytics(article)}
              />
            ))}
          </div>
        )}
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
