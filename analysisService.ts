import { type ArticleAnalysis, type NewsArticle, type BiasLabel, type SourceBias, type TimelineEvent } from "@shared/schema";
import { analyzeFactCheck } from "./factCheckService";
import { analyzeSentiment } from "./sentimentService";

export async function generateArticleAnalysis(article: NewsArticle): Promise<ArticleAnalysis> {
  const text = `${article.title}. ${article.summary}. ${article.content || ""}`;

  const factCheck = await analyzeFactCheck(article.id, text);
  const sentiment = analyzeSentiment(text);

  const biasCoverage = generateBiasCoverage(article);
  const timeline = generateTimeline(article);

  return {
    articleId: article.id,
    truthScore: factCheck.overallTruthScore,
    sourcesCount: 3 + Math.floor(Math.random() * 5),
    factCheck,
    sentiment,
    platformSentiments: [
      {
        platform: "Twitter",
        sentiment: {
          positive: 45 + Math.floor(Math.random() * 20),
          neutral: 30 + Math.floor(Math.random() * 15),
          negative: 15 + Math.floor(Math.random() * 20),
          overall: "neutral" as const,
        },
        engagementCount: 1200 + Math.floor(Math.random() * 5000),
      },
      {
        platform: "Reddit",
        sentiment: {
          positive: 35 + Math.floor(Math.random() * 25),
          neutral: 40 + Math.floor(Math.random() * 15),
          negative: 20 + Math.floor(Math.random() * 15),
          overall: "neutral" as const,
        },
        engagementCount: 800 + Math.floor(Math.random() * 3000),
      },
    ],
    biasCoverage,
    timeline,
  };
}

function generateBiasCoverage(article: NewsArticle): SourceBias[] {
  const biasLabels: BiasLabel[] = ["left-leaning", "center", "right-leaning"];
  const sources = [
    { name: article.sourceName, label: "center" as BiasLabel, headline: article.title },
    { name: "Progressive News", label: "left-leaning" as BiasLabel, headline: `${article.title.substring(0, 60)}... - A Progressive Take` },
    { name: "Conservative Review", label: "right-leaning" as BiasLabel, headline: `${article.title.substring(0, 60)}... - Analysis` },
  ];

  return sources.map((source, index) => ({
    sourceId: `source-${index}`,
    sourceName: source.name,
    biasLabel: source.label,
    headline: source.headline,
  }));
}

function generateTimeline(article: NewsArticle): TimelineEvent[] {
  const pubTime = new Date(article.pubDate).getTime();

  return [
    {
      timestamp: new Date(pubTime).toISOString(),
      event: "Story first published",
      sourceCount: 1,
      type: "initial" as const,
    },
    {
      timestamp: new Date(pubTime + 2 * 60 * 60 * 1000).toISOString(),
      event: "Additional sources confirm key details",
      sourceCount: 3,
      type: "update" as const,
    },
    {
      timestamp: new Date(pubTime + 6 * 60 * 60 * 1000).toISOString(),
      event: "Major news outlets provide coverage",
      sourceCount: 8,
      type: "update" as const,
    },
  ];
}
