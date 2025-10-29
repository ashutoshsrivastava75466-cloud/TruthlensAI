import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, CheckCircle, AlertTriangle, TrendingUp, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TruthScore } from "./TruthScore";
import { SentimentChart } from "./SentimentChart";
import { BiasLabel } from "./BiasLabel";
import { type ArticleAnalysis } from "@shared/schema";

interface AnalyticsOverlayProps {
  analysis: ArticleAnalysis;
  isOpen: boolean;
  onClose: () => void;
}

export function AnalyticsOverlay({ analysis, isOpen, onClose }: AnalyticsOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={onClose}
            data-testid="overlay-backdrop"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] overflow-y-auto"
            data-testid="overlay-analytics"
          >
            <Card className="rounded-t-xl rounded-b-none border-t border-x-0 border-b-0 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-foreground">Analysis Overview</h3>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onClose}
                  className="h-8 w-8"
                  data-testid="button-close"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Truth Score</span>
                  </div>
                  <TruthScore score={analysis.truthScore} size="lg" />
                </div>

                <Card className="p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground font-medium">Sources</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-sources-count">
                    {analysis.sourcesCount}
                  </p>
                </Card>

                <Card className="p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-truth-high" />
                    <span className="text-xs text-muted-foreground font-medium">Verified</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-verified-count">
                    {analysis.factCheck.verifiedFacts.length}
                  </p>
                </Card>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Public Sentiment</span>
                </div>
                <SentimentChart sentiment={analysis.sentiment} />
              </div>

              {analysis.biasCoverage.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Bias Coverage</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analysis.biasCoverage.map((source, index) => (
                      <BiasLabel key={index} bias={source.biasLabel} />
                    ))}
                  </div>
                </div>
              )}

              {analysis.factCheck.claims.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Key Claims</span>
                  </div>
                  <div className="space-y-2">
                    {analysis.factCheck.claims.slice(0, 3).map((claim, index) => (
                      <Card key={index} className="p-3">
                        <p className="text-sm text-foreground/90" data-testid={`text-claim-${index}`}>
                          {claim.claim}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground font-mono">
                            Worthiness: {Math.round(claim.checkWorthinessScore * 100)}%
                          </span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
