# TechPulse

TechPulse is a futuristic AI-focused editorial website built with Next.js, TypeScript, and TailwindCSS. It includes rich long-form articles, category and tag browsing, newsletter sections, and Prebid.js-ready ad slots.

## Manual Setup

Run the following yourself from the project root.

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open the site

Visit:

```text
http://localhost:3000
```

## Optional Checks

### Run lint

```bash
npm run lint
```

### Create a production build

```bash
npm run build
npm run start
```

## Content Included

The site has been populated with long-form AI editorial content covering:

- Agentic AI Systems
- LLM Testing & Evaluation
- AI in Software Testing
- Vector Databases & RAG
- AI Coding Assistants & Developer Productivity
- Edge AI & On-Device Intelligence
- Multimodal AI
- Personal AI workflow experiments
- AI production failure analysis
- AI testing tools reviews
- The hidden cost of AI in development

## Main Routes

- `/` - Homepage
- `/articles` - All articles
- `/article/[slug]` - Individual article pages
- `/categories` - Category index
- `/category/[slug]` - Category detail pages
- `/tag/[slug]` - Tag detail pages
- `/about` - About page
- `/subscribe` - Newsletter page

## Content Source

Primary editorial content lives in:

```text
src/data/content.ts
```

## Ads / Monetization

Prebid.js-ready ad slot logic lives in:

```text
src/lib/prebid.ts
src/components/ui/AdSlot.tsx
```

Update bidder config in `src/lib/prebid.ts` before connecting real monetization partners.
