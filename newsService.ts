import { type NewsArticle, type SearchParams } from "@shared/schema";

const NEWSDATA_API_KEY = process.env.NEWSDATA_API_KEY;
const NEWSDATA_BASE_URL = "https://newsdata.io/api/1/news";

export async function fetchNews(params: SearchParams = {}): Promise<NewsArticle[]> {
  if (!NEWSDATA_API_KEY) {
    console.warn("NEWSDATA_API_KEY not set, returning mock data");
    return getMockNews(params);
  }

  try {
    const queryParams = new URLSearchParams({
      apikey: NEWSDATA_API_KEY,
      language: params.language || "en",
    });

    if (params.query) {
      queryParams.append("q", params.query);
    }

    if (params.category && params.category !== "general") {
      queryParams.append("category", params.category);
    }

    const response = await fetch(`${NEWSDATA_BASE_URL}?${queryParams}`);
    
    if (!response.ok) {
      throw new Error(`NewsData API error: ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.results || !Array.isArray(data.results)) {
      return getMockNews(params);
    }

    const articles: NewsArticle[] = data.results.map((item: any) => ({
      id: item.article_id || `news-${Date.now()}-${Math.random()}`,
      title: item.title || "Untitled",
      summary: item.description || item.content?.substring(0, 200) || "No summary available",
      imageUrl: item.image_url || null,
      sourceId: item.source_id || "unknown",
      sourceName: item.source_name || item.source_id || "Unknown Source",
      sourceIcon: item.source_icon || null,
      category: item.category?.[0] || "general",
      pubDate: new Date(item.pubDate || Date.now()),
      link: item.link || "#",
      content: item.content || null,
      language: item.language || "en",
      country: item.country?.[0] || null,
      keywords: item.keywords || [],
    }));

    return articles.slice(0, 20);
  } catch (error) {
    console.error("Error fetching news:", error);
    return getMockNews(params);
  }
}

function getMockNews(params: SearchParams = {}): NewsArticle[] {
  const mockArticles: NewsArticle[] = [
    {
      id: "mock-1",
      title: "AI Breakthrough: New Model Achieves Human-Level Reasoning",
      summary: "Researchers unveil a groundbreaking artificial intelligence model that demonstrates unprecedented reasoning capabilities, potentially revolutionizing multiple industries from healthcare to scientific research.",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      sourceId: "tech-news",
      sourceName: "Tech News Daily",
      sourceIcon: null,
      category: "technology",
      pubDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
      link: "#",
      content: null,
      language: "en",
      country: "us",
      keywords: ["AI", "technology", "research"],
    },
    {
      id: "mock-2",
      title: "Global Climate Summit Reaches Historic Agreement",
      summary: "World leaders at the climate summit have agreed to ambitious new targets for carbon reduction, marking a significant step forward in international cooperation on environmental issues.",
      imageUrl: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&q=80",
      sourceId: "world-news",
      sourceName: "World News Network",
      sourceIcon: null,
      category: "politics",
      pubDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
      link: "#",
      content: null,
      language: "en",
      country: "ch",
      keywords: ["climate", "politics", "environment"],
    },
    {
      id: "mock-3",
      title: "Major Tech Company Announces Revolutionary Product",
      summary: "In a surprise announcement, leading technology firm reveals innovative device that promises to change how we interact with digital content, combining cutting-edge hardware with AI capabilities.",
      imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
      sourceId: "business-insider",
      sourceName: "Business Insider",
      sourceIcon: null,
      category: "business",
      pubDate: new Date(Date.now() - 8 * 60 * 60 * 1000),
      link: "#",
      content: null,
      language: "en",
      country: "us",
      keywords: ["business", "technology", "innovation"],
    },
    {
      id: "mock-4",
      title: "Breakthrough in Cancer Research Shows Promising Results",
      summary: "Scientists report significant progress in developing a new treatment approach that has shown remarkable effectiveness in early trials, offering hope to millions of patients worldwide.",
      imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80",
      sourceId: "health-times",
      sourceName: "Health Times",
      sourceIcon: null,
      category: "health",
      pubDate: new Date(Date.now() - 12 * 60 * 60 * 1000),
      link: "#",
      content: null,
      language: "en",
      country: "us",
      keywords: ["health", "science", "medical"],
    },
    {
      id: "mock-5",
      title: "Space Agency Announces Plans for Lunar Base",
      summary: "National space program reveals ambitious roadmap for establishing permanent human presence on the Moon, including details about infrastructure, timelines, and international partnerships.",
      imageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80",
      sourceId: "science-daily",
      sourceName: "Science Daily",
      sourceIcon: null,
      category: "science",
      pubDate: new Date(Date.now() - 18 * 60 * 60 * 1000),
      link: "#",
      content: null,
      language: "en",
      country: "us",
      keywords: ["space", "science", "exploration"],
    },
  ];

  let filtered = mockArticles;

  if (params.category && params.category !== "general") {
    filtered = filtered.filter((article) => article.category === params.category);
  }

  if (params.query) {
    const query = params.query.toLowerCase();
    filtered = filtered.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query)
    );
  }

  return filtered;
}
