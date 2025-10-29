# Truth Lens - Multi-Source News Aggregation and Analysis

## Project Overview

Truth Lens is a mobile-first web application that provides users with concise, multi-perspective news summaries enhanced by AI-powered truth verification, bias detection, and public sentiment analysis. Built with modern web technologies, it delivers a stunning, swipeable card interface optimized for 60fps animations and seamless user interactions.

## Tech Stack

### Frontend
- **React** with TypeScript for type-safe component development
- **Wouter** for lightweight client-side routing
- **TanStack Query** for efficient server state management
- **Framer Motion** for smooth animations and swipe gestures
- **Tailwind CSS** with custom design tokens for responsive styling
- **Shadcn UI** components for consistent, accessible interface elements
- **Recharts** for data visualization (sentiment charts, analytics)

### Backend
- **Express.js** for REST API endpoints
- **TypeScript** for end-to-end type safety
- **In-memory storage** for caching news articles and user preferences

### External APIs
- **NewsData.io** - Real-time news article aggregation from multiple sources
- **ClaimBuster** - AI-powered fact-checking and claim worthiness scoring
- **Custom sentiment analysis** - Basic NLP for article sentiment detection

## Application Features

### Core Features
1. **Swipeable News Cards**
   - 60-word summaries with prominent headlines
   - High-quality images from news sources
   - Smooth drag-to-swipe interactions with spring physics
   - Quick access to analytics via swipe-up gesture

2. **Analytics Overlay**
   - Truth score (0-100) with visual indicators
   - Number of sources analyzed
   - Fact-check summary with verified/disputed claims
   - Sentiment breakdown (positive/neutral/negative)
   - Bias coverage distribution

3. **Detailed Analysis View**
   - Multi-source headline comparison
   - Bias labels (left-leaning, center, right-leaning)
   - Verified facts vs disputed claims
   - Public sentiment charts
   - Story development timeline

4. **Search & Filtering**
   - Keyword-based search functionality
   - Category filters (general, business, technology, science, health, sports, entertainment, politics)
   - Real-time results

5. **User Preferences**
   - News category selection
   - Language preferences
   - Bias balance slider
   - View density options
   - Notification settings

### Design System

**Typography**
- Primary: Inter (clean, modern sans-serif for all UI text)
- Accent: Space Grotesk (monospace for data/statistics)

**Color Palette**
- Truth scores: Green (high), Yellow (medium), Red (low)
- Bias indicators: Blue (left), Gray (center), Red (right)
- Sentiment: Green (positive), Gray (neutral), Red (negative)

**Layout**
- Mobile-first responsive design
- Max-width containers for optimal reading
- Consistent spacing: 4px, 8px, 12px, 16px, 20px, 24px
- 64px fixed navigation header
- Card-based content presentation

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── BiasLabel.tsx    # Bias indicator pills
│   │   │   ├── TruthScore.tsx   # Truth score display
│   │   │   ├── SentimentChart.tsx # Sentiment visualization
│   │   │   ├── Timeline.tsx     # Story timeline
│   │   │   ├── NewsCard.tsx     # Swipeable article cards
│   │   │   ├── AnalyticsOverlay.tsx # Analytics modal
│   │   │   ├── DetailView.tsx   # Full article view
│   │   │   ├── SearchBar.tsx    # Search interface
│   │   │   ├── SettingsPanel.tsx # User preferences
│   │   │   ├── Navigation.tsx   # Top navigation bar
│   │   │   ├── LoadingCard.tsx  # Loading states
│   │   │   └── EmptyState.tsx   # Empty/error states
│   │   ├── pages/
│   │   │   ├── Home.tsx         # Main news feed
│   │   │   └── Search.tsx       # Search page
│   │   ├── App.tsx              # Root component
│   │   └── index.css            # Global styles
│   └── index.html
├── server/
│   ├── services/
│   │   ├── newsService.ts       # NewsData.io integration
│   │   ├── factCheckService.ts  # ClaimBuster integration
│   │   ├── sentimentService.ts  # Sentiment analysis
│   │   └── analysisService.ts   # Article analysis aggregation
│   ├── routes.ts                # API endpoints
│   └── storage.ts               # In-memory data store
└── shared/
    └── schema.ts                # Shared TypeScript types

```

## API Endpoints

### GET /api/news
Fetch news articles with optional filters
- Query params: `q` (search query), `category`, `language`
- Returns: Array of NewsArticle objects

### GET /api/news/:id
Get a specific article by ID
- Returns: NewsArticle object

### GET /api/analysis/:id
Get comprehensive analysis for an article
- Returns: ArticleAnalysis with fact-check, sentiment, bias data, and timeline

### GET /api/preferences
Fetch user preferences
- Returns: UserPreferences object

### PUT /api/preferences
Update user preferences
- Body: Partial UserPreferences object
- Returns: Updated UserPreferences

## Data Models

### NewsArticle
- id, title, summary, imageUrl
- sourceId, sourceName, sourceIcon
- category, pubDate, link, content
- language, country, keywords

### ArticleAnalysis
- articleId, truthScore, sourcesCount
- factCheck (claims, verified facts, disputed claims)
- sentiment (positive/neutral/negative percentages)
- platformSentiments (Twitter, Reddit)
- biasCoverage (multi-source comparison)
- timeline (story development events)

### UserPreferences
- categories (array of selected categories)
- language, biasBalance
- viewDensity, enableNotifications

## Environment Variables

Optional API keys for enhanced functionality:
- `NEWSDATA_API_KEY` - For live news data (falls back to mock data if not set)
- `CLAIMBUSTER_API_KEY` - For fact-checking (uses mock claims if not set)

## Development

The application runs with:
```bash
npm run dev
```

This starts both the Express backend and Vite frontend on the same port, accessible at the Replit preview URL.

## User Journeys

1. **Browse News**: User lands on home page → sees swipeable news cards → taps to read full article
2. **View Analytics**: User swipes up on card → sees truth score and analytics → reviews fact-check details
3. **Search**: User clicks search icon → enters keyword → filters by category → views results
4. **Customize**: User opens settings → selects preferred categories → adjusts bias balance → saves

## Performance

- Lazy loading for images
- Query caching with TanStack Query
- Debounced search inputs
- 60fps animations with Framer Motion
- Responsive images for different screen sizes

## Accessibility

- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader friendly
- Minimum 48x48px tap targets
- Color-independent information (icons + text)

## Recent Changes

- 2025-10-29: Initial project setup with full MVP features
- Complete frontend component library
- Backend API implementation with NewsData.io and ClaimBuster integration
- Mock data fallbacks for development without API keys
