import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { fetchNews } from "./services/newsService";
import { generateArticleAnalysis } from "./services/analysisService";
import { type SearchParams } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/news", async (req, res) => {
    try {
      const params: SearchParams = {
        query: req.query.q as string,
        category: req.query.category as any,
        language: req.query.language as string || "en",
      };

      const articles = await fetchNews(params);

      for (const article of articles) {
        await storage.cacheArticle(article);
      }

      res.json(articles);
    } catch (error) {
      console.error("Error fetching news:", error);
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  app.get("/api/news/:id", async (req, res) => {
    try {
      const article = await storage.getCachedArticle(req.params.id);

      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }

      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ error: "Failed to fetch article" });
    }
  });

  app.post("/api/fact-check", async (req, res) => {
    try {
      const { factCheckRequestSchema } = await import("@shared/schema");
      
      const validationResult = factCheckRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid fact-check request", 
          details: validationResult.error.issues 
        });
      }

      const { articleId, text } = validationResult.data;
      const { analyzeFactCheck } = await import("./services/factCheckService");
      const factCheck = await analyzeFactCheck(articleId, text);

      res.json(factCheck);
    } catch (error) {
      console.error("Error performing fact check:", error);
      res.status(500).json({ error: "Failed to perform fact check" });
    }
  });

  app.get("/api/sentiment/:id", async (req, res) => {
    try {
      const article = await storage.getCachedArticle(req.params.id);

      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }

      const { analyzeSentiment } = await import("./services/sentimentService");
      const text = `${article.title}. ${article.summary}. ${article.content || ""}`;
      const sentiment = analyzeSentiment(text);

      res.json(sentiment);
    } catch (error) {
      console.error("Error analyzing sentiment:", error);
      res.status(500).json({ error: "Failed to analyze sentiment" });
    }
  });

  app.get("/api/analysis/:id", async (req, res) => {
    try {
      let analysis = await storage.getCachedAnalysis(req.params.id);

      if (!analysis) {
        const article = await storage.getCachedArticle(req.params.id);

        if (!article) {
          return res.status(404).json({ error: "Article not found" });
        }

        analysis = await generateArticleAnalysis(article);
        await storage.cacheAnalysis(analysis);
      }

      res.json(analysis);
    } catch (error) {
      console.error("Error generating analysis:", error);
      res.status(500).json({ error: "Failed to generate analysis" });
    }
  });

  app.get("/api/preferences", async (req, res) => {
    try {
      const preferences = await storage.getPreferences();
      res.json(preferences);
    } catch (error) {
      console.error("Error fetching preferences:", error);
      res.status(500).json({ error: "Failed to fetch preferences" });
    }
  });

  app.put("/api/preferences", async (req, res) => {
    try {
      const { insertUserPreferencesSchema } = await import("@shared/schema");
      
      const validationResult = insertUserPreferencesSchema.partial().safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid preferences data", 
          details: validationResult.error.issues 
        });
      }

      const preferences = await storage.updatePreferences(validationResult.data);
      res.json(preferences);
    } catch (error) {
      console.error("Error updating preferences:", error);
      res.status(500).json({ error: "Failed to update preferences" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
