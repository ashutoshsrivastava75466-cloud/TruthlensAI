import { type User, type InsertUser, type NewsArticle, type UserPreferences, type ArticleAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  cacheArticle(article: NewsArticle): Promise<void>;
  getCachedArticle(id: string): Promise<NewsArticle | undefined>;
  getCachedArticles(): Promise<NewsArticle[]>;
  
  cacheAnalysis(analysis: ArticleAnalysis): Promise<void>;
  getCachedAnalysis(articleId: string): Promise<ArticleAnalysis | undefined>;
  
  getPreferences(): Promise<UserPreferences>;
  updatePreferences(preferences: Partial<UserPreferences>): Promise<UserPreferences>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private articles: Map<string, NewsArticle>;
  private analyses: Map<string, ArticleAnalysis>;
  private preferences: UserPreferences;

  constructor() {
    this.users = new Map();
    this.articles = new Map();
    this.analyses = new Map();
    this.preferences = {
      id: randomUUID(),
      userId: null,
      categories: ["general", "technology", "business", "science"],
      language: "en",
      biasBalance: 50,
      viewDensity: "comfortable",
      enableNotifications: 0,
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async cacheArticle(article: NewsArticle): Promise<void> {
    this.articles.set(article.id, article);
  }

  async getCachedArticle(id: string): Promise<NewsArticle | undefined> {
    return this.articles.get(id);
  }

  async getCachedArticles(): Promise<NewsArticle[]> {
    return Array.from(this.articles.values());
  }

  async cacheAnalysis(analysis: ArticleAnalysis): Promise<void> {
    this.analyses.set(analysis.articleId, analysis);
  }

  async getCachedAnalysis(articleId: string): Promise<ArticleAnalysis | undefined> {
    return this.analyses.get(articleId);
  }

  async getPreferences(): Promise<UserPreferences> {
    return this.preferences;
  }

  async updatePreferences(updates: Partial<UserPreferences>): Promise<UserPreferences> {
    this.preferences = { ...this.preferences, ...updates };
    return this.preferences;
  }
}

export const storage = new MemStorage();
