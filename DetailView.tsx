import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type NewsArticle, type ArticleAnalysis } from "@shared/schema";
import { BiasLabel } from "./BiasLabel";
import { SentimentChart } from "./SentimentChart";
import { Timeline } from "./Timeline";
import { TruthScore } from "./TruthScore";
import { formatDistanceToNow } from "date-fns";

interface DetailViewProps {
  article: NewsArticle;
  analysis: ArticleAnalysis;
  isOpen: boolean;
  onClose: () => void;
}

export function DetailView({ article, analysis, isOpen, onClose }: DetailViewProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background"
          data-testid="view-detail"
        >
          <div className="h-full flex flex-col">
            <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b">
              <div className="flex items-center justify-between p-4">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onClose}
                  data-testid="button-close-detail"
                >
                  <X className="w-5 h-5" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="gap-2"
                  data-testid="button-original"
                >
                  <a href={article.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Original
                  </a>
                </Button>
              </div>
            </header>

            <ScrollArea className="flex-1">
              <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
                {article.imageUrl && (
                  <div className="relative w-full h-64 sm:h-96 rounded-lg overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      data-testid="img-detail-hero"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" data-testid="badge-source-detail">
                      {article.sourceName}
                    </Badge>
                    <Badge variant="outline" data-testid="badge-category-detail">
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
                      <Clock className="w-3.5 h-3.5" />
                      <span data-testid="text-pubdate">
                        {formatDistanceToNow(new Date(article.pubDate), { addSuffix: true })}
                      </span>
                    </div>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight" data-testid="text-detail-headline">
                    {article.title}
                  </h1>

                  <p className="text-lg text-foreground/90 leading-relaxed" data-testid="text-detail-summary">
                    {article.summary}
                  </p>
                </div>

                <Card className="p-4 sm:p-6 space-y-4">
                  <h3 className="text-lg font-bold text-foreground">Quick Stats</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <TruthScore score={analysis.truthScore} size="md" showLabel={false} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground font-medium">Sources Analyzed</p>
                      <p className="text-2xl font-bold text-foreground" data-testid="text-sources-analyzed">
                        {analysis.sourcesCount}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground font-medium">Claims Verified</p>
                      <p className="text-2xl font-bold text-foreground" data-testid="text-claims-verified">
                        {analysis.factCheck.verifiedFacts.length}
                      </p>
                    </div>
                  </div>
                </Card>

                {analysis.biasCoverage.length > 0 && (
                  <section>
                    <h3 className="text-xl font-bold text-foreground mb-4">Multi-Source Comparison</h3>
                    <div className="space-y-3">
                      {analysis.biasCoverage.map((source, index) => (
                        <Card key={index} className="p-4" data-testid={`card-source-${index}`}>
                          <div className="flex items-start gap-3">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-sm text-foreground">{source.sourceName}</span>
                                <BiasLabel bias={source.biasLabel} />
                              </div>
                              <p className="text-sm text-foreground/90">{source.headline}</p>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </section>
                )}

                <Separator />

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-truth-high" />
                    Fact Check Summary
                  </h3>
                  <div className="space-y-4">
                    {analysis.factCheck.verifiedFacts.length > 0 && (
                      <Card className="p-4 border-truth-high/20 bg-truth-high/5">
                        <h4 className="font-semibold text-sm text-foreground mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-truth-high" />
                          Verified Facts
                        </h4>
                        <ul className="space-y-2">
                          {analysis.factCheck.verifiedFacts.map((fact, index) => (
                            <li key={index} className="text-sm text-foreground/90 flex gap-2" data-testid={`text-verified-${index}`}>
                              <span className="text-truth-high">•</span>
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    )}

                    {analysis.factCheck.disputedClaims.length > 0 && (
                      <Card className="p-4 border-truth-low/20 bg-truth-low/5">
                        <h4 className="font-semibold text-sm text-foreground mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-truth-low" />
                          Disputed Claims
                        </h4>
                        <ul className="space-y-2">
                          {analysis.factCheck.disputedClaims.map((claim, index) => (
                            <li key={index} className="text-sm text-foreground/90 flex gap-2" data-testid={`text-disputed-${index}`}>
                              <span className="text-truth-low">•</span>
                              <span>{claim}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    )}
                  </div>
                </section>

                <Separator />

                <section>
                  <h3 className="text-xl font-bold text-foreground mb-4">Sentiment Breakdown</h3>
                  <Card className="p-4">
                    <SentimentChart sentiment={analysis.sentiment} />
                  </Card>
                </section>

                {analysis.timeline.length > 0 && (
                  <>
                    <Separator />
                    <section>
                      <h3 className="text-xl font-bold text-foreground mb-4">Story Timeline</h3>
                      <Card className="p-4">
                        <Timeline events={analysis.timeline} />
                      </Card>
                    </section>
                  </>
                )}
              </div>
            </ScrollArea>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
