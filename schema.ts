import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// News Article Types
export const newsArticles = pgTable("news_articles", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  imageUrl: text("image_url"),
  sourceId: text("source_id").notNull(),
  sourceName: text("source_name").notNull(),
  sourceIcon: text("source_icon"),
  category: text("category").notNull(),
  pubDate: timestamp("pub_date").notNull(),
  link: text("link").notNull(),
  content: text("content"),
  language: text("language").default("en"),
  country: text("country"),
  keywords: text("keywords").array(),
});

export type NewsArticle = typeof newsArticles.$inferSelect;

// Fact Check Data
export interface FactCheckClaim {
  claim: string;
  checkWorthinessScore: number;
  verdict?: "true" | "false" | "mixed" | "unverified";
  evidence?: string;
  source?: string;
}

export interface FactCheckResult {
  articleId: string;
  overallTruthScore: number;
  claims: FactCheckClaim[];
  verifiedFacts: string[];
  disputedClaims: string[];
  sourcesAnalyzed: number;
  lastChecked: string;
}

// Sentiment Analysis
export interface SentimentData {
  positive: number;
  neutral: number;
  negative: number;
  overall: "positive" | "neutral" | "negative";
}

export interface PlatformSentiment {
  platform: string;
  sentiment: SentimentData;
  engagementCount?: number;
}

// Bias Detection
export type BiasLabel = "left-leaning" | "center" | "right-leaning" | "unbiased";

export interface SourceBias {
  sourceId: string;
  sourceName: string;
  biasLabel: BiasLabel;
  headline: string;
}

// Multi-source Analysis
export interface ArticleAnalysis {
  articleId: string;
  truthScore: number;
  sourcesCount: number;
  factCheck: FactCheckResult;
  sentiment: SentimentData;
  platformSentiments: PlatformSentiment[];
  biasCoverage: SourceBias[];
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  timestamp: string;
  event: string;
  sourceCount: number;
  type: "initial" | "update" | "correction" | "gap";
}

// User Preferences
export const userPreferences = pgTable("user_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  categories: text("categories").array().default(sql`ARRAY['general', 'technology', 'business', 'science']::text[]`),
  language: text("language").default("en"),
  biasBalance: real("bias_balance").default(50),
  viewDensity: text("view_density").default("comfortable"),
  enableNotifications: integer("enable_notifications").default(0),
});

export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({
  id: true,
});

export type UserPreferences = typeof userPreferences.$inferSelect;
export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;

// Available news categories
export const NEWS_CATEGORIES = [
  "general",
  "business",
  "technology",
  "science",
  "health",
  "sports",
  "entertainment",
  "politics",
] as const;

export type NewsCategory = typeof NEWS_CATEGORIES[number];

// API Response Types
export interface NewsAPIResponse {
  status: string;
  totalResults: number;
  results: NewsArticle[];
  nextPage?: string;
}

export interface SearchParams {
  query?: string;
  category?: NewsCategory;
  language?: string;
  page?: number;
}

// Fact Check Request Schema
export const factCheckRequestSchema = z.object({
  articleId: z.string().min(1, "Article ID is required"),
  text: z.string().min(10, "Text must be at least 10 characters"),
});

export type FactCheckRequest = z.infer<typeof factCheckRequestSchema>;
