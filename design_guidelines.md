# Truth Lens — Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Twitter/X's news feed mechanics, Apple News's clean card design, and Medium's reading experience. This creates a trustworthy, content-focused interface optimized for rapid news consumption with depth available on demand.

**Core Principles**:
- Information density without clutter
- Clear visual hierarchy distinguishing fact from opinion
- Swipe-first interaction model
- Trust through transparency (showing sources, scores, bias indicators)

## Typography System

**Font Families** (Google Fonts via CDN):
- Primary: Inter (headlines, UI elements, body text)
- Accent: Space Grono (truth scores, statistics, data points)

**Type Scale**:
- Article Headlines: 24px bold (mobile), 28px bold (desktop)
- Card Summaries: 16px regular, 1.5 line-height
- Source Labels: 13px medium
- Truth Scores: 32px bold (accent font)
- Meta Information: 12px regular
- Navigation: 14px medium
- Detailed Analysis Headers: 20px bold
- Comparison Text: 15px regular

**Hierarchy Pattern**: Headlines → Scores → Body → Meta, with clear weight differentiation (bold vs medium vs regular)

## Layout System

**Spacing Primitives** (Tailwind units):
- Core spacing set: 2, 4, 6, 8, 12, 16, 20
- Card padding: p-4 (mobile), p-6 (desktop)
- Section gaps: gap-6 (cards), gap-4 (UI elements)
- Navigation height: h-16
- Icon sizes: w-6 h-6 (standard), w-8 h-8 (featured)

**Grid Structure**:
- Mobile: Single column, full-width cards with 4-unit gutters
- Tablet: Single column, max-w-2xl centered
- Desktop: max-w-4xl centered for primary feed, max-w-6xl for detailed analysis view

**Card Dimensions**:
- Card height: Auto-fit content with min-h-64 on mobile
- Image aspect ratio: 16:9 or 3:2 for news thumbnails
- Swipe threshold: 80px horizontal movement

## Component Library

### Navigation Bar (Fixed Top)
- Height: 64px with bottom border separator
- Three-icon layout: Home (left), Search (center), Settings (right)
- Icons: Heroicons outline style at 24px
- Background: Subtle backdrop blur when scrolling over content
- Shadow on scroll for depth

### News Card (Primary Component)
**Card Structure**:
- Rounded corners (rounded-lg)
- Shadow elevation (shadow-md default, shadow-xl on interaction)
- Image placement: Top third of card, full-width
- Image overlay gradient: Subtle bottom fade for text readability
- Content padding: 16px all sides below image
- Border: 1px subtle separator

**Card Content Layout**:
- Source badges: Top-left corner on image (8px from edges), pill-shaped with semi-transparent background
- Headline: Below image, 2-line max with ellipsis
- Summary: 60-word block, 3-line max visible
- Bottom row: Flex layout with timestamp (left), bookmark icon (right)

**Analytics Overlay** (Swipe trigger):
- Slide in from bottom or expand from card
- Full-width container with 20px padding
- Grid layout: 2 columns on mobile, 3-4 on desktop
- Metric cards: Icon + Number + Label pattern
- Truth Score: Prominent placement (2x size), circular progress indicator
- Charts: Compact bar graphs for sentiment, simple icon arrays for bias distribution

### Detailed Analysis View (Full Screen Modal)
**Layout Structure**:
- Full-screen takeover with slide-up animation
- Close button: Top-right, 48px tap target
- Scrollable content area with fixed header

**Content Sections** (stacked vertically):
1. **Hero**: Full article image with gradient overlay, headline superimposed
2. **Quick Stats Bar**: Horizontal scroll of metric pills (sources, truth score, sentiment)
3. **Multi-Source Comparison**: 
   - Source logos in horizontal row
   - Stacked headline variants with bias labels (pill badges: left-leaning, center, right-leaning)
   - Side-by-side comparison on desktop (grid-cols-2 lg:grid-cols-3)
4. **Fact Check Section**:
   - Verified facts: Green checkmark icon + statement
   - Disputed claims: Yellow alert icon + claim + counter-evidence
   - List format with alternating background shading
5. **Sentiment Breakdown**:
   - Horizontal bar chart showing positive/neutral/negative percentages
   - Platform icons (Twitter, Reddit) with individual sentiment scores
   - Engagement metrics in small cards (shares, comments)
6. **Timeline View**:
   - Vertical timeline with dot markers
   - Story development milestones
   - Coverage gap indicators (dashed lines)
   - Timestamp labels at each node

### Search Interface
**Search Bar**:
- Full-width on mobile, max-w-xl on desktop
- Magnifying glass icon (left, 16px from edge)
- Clear button (right, appears on input)
- Placeholder: "Search news by keyword or topic"
- Active state: Slight scale and shadow lift

**Filter Chips**:
- Horizontal scrollable row below search
- Pill-shaped buttons: Categories (Politics, Tech, Science, etc.)
- Active state: Filled style
- Inactive: Outline style

**Results**:
- Same card format as main feed
- "No results" state: Icon + message + suggestion chips

### Settings Panel
**Layout**:
- Slide-in drawer from right (desktop) or bottom sheet (mobile)
- Section headers with divider lines

**Preference Groups**:
1. **News Categories**: Toggle switches in vertical list (Politics, Technology, Business, Science, Entertainment, Sports, Health)
2. **Language**: Dropdown selector with flag icons
3. **Bias Balance**: Slider control with left-center-right markers, shows percentage distribution
4. **Notifications**: Toggle switches for breaking news, daily digest
5. **Display**: Toggle for compact/comfortable view density

### Micro-Components
**Bias Labels**: Small pill badges with 2px border, 4px padding, 12px font
**Source Counters**: Circular badge with number, 20px diameter
**Sentiment Icons**: Emoji-style or outline icons (happy, neutral, sad faces)
**Progress Indicators**: Thin circular rings for truth scores (strokeWidth: 4px)
**Timestamps**: Relative time format ("2h ago") with subtle styling

## Animations & Interactions

**Card Swipe**:
- Transform: translateX on drag with spring physics
- Resistance at edges (rubber-band effect)
- Opacity fade on swipe-away
- Snap back animation: 200ms ease-out

**Overlay Transitions**:
- Slide-up: 300ms ease-out
- Backdrop fade: 200ms
- Stagger children: 50ms delay between elements

**Navigation**:
- No transitions on main nav (instant)
- Icon scale on tap: 0.95 scale for 100ms

**Scroll Behavior**:
- Smooth snap to card boundaries (scroll-snap-type: y mandatory)
- Navigation shadow appears after 20px scroll
- Parallax on detail view images (subtle, 0.5x scroll speed)

## Images

**Hero/Featured Images**:
- Main feed cards: 360x200px thumbnails (mobile), 720x400px (desktop)
- Detailed view hero: Full-width, 60vh max-height
- Sources: Logo icons at 32x32px
- All images: Object-fit cover, lazy loading

**Image Descriptions**:
1. **Card Thumbnails**: Relevant news photography matching article content (protests, events, portraits, technology, etc.)
2. **Detail View Hero**: High-resolution version of card thumbnail, full bleed
3. **Source Logos**: Official news outlet logos (CNN, BBC, Reuters, etc.) in a horizontal array
4. **Sentiment Icons**: Simple line-style emoji faces or abstract mood representations
5. **Empty States**: Illustrations for no results, no saved articles (simple, friendly line art)

**Image Treatment**:
- Subtle gradient overlays on all hero images for text contrast
- Buttons on images: Frosted glass background (backdrop-blur-md) with semi-transparent fill
- No hover states on image buttons

## Accessibility Standards

- Minimum tap targets: 48x48px throughout
- Color-independent information: All bias/truth indicators use icons + text labels
- Keyboard navigation: Tab through cards, Enter to expand, Escape to close
- Screen reader: Semantic HTML, ARIA labels on all interactive elements, live region for dynamic content updates
- Focus indicators: 2px outline offset by 2px on all interactive elements
- Skip links: "Skip to main content" for navigation bypass

## Responsive Breakpoints

- Mobile: < 640px (single column, touch-optimized)
- Tablet: 640px - 1024px (single column, larger cards)
- Desktop: > 1024px (centered layout, multi-column analysis view)