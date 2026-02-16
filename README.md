# CleanReader API

> Transform any web article into clean, LLM-ready Markdown

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org)

## 🎯 What is CleanReader?

CleanReader API extracts clean content from any web URL and converts it to pristine Markdown, perfect for LLMs (ChatGPT, Claude) and RAG pipelines.

**Key Features:**
- 🧹 **Mozilla Readability** - Firefox Reader Mode algorithm under the hood
- ⚡ **Serverless** - AWS Lambda for instant scaling
- 💰 **Generous Free Tier** - 100 requests/day free
- 🔓 **Open Source Core** - Transparent and customizable

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 20.0.0
- **pnpm** >= 8.0.0 (or npm/yarn)
- **AWS Account** (for deployment)
- **Supabase Account** (for database)
- **Upstash Account** (for rate limiting)

### Installation

```bash
# Clone the repository
git clone https://github.com/RaoulBonsso/cleanreader-api.git
cd cleanreader-api

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Fill in your credentials (see SERVICES.md)
```

### Development

```bash
# Start SST in dev mode (live Lambda development)
pnpm dev

# In another terminal, run tests
pnpm test

# Watch mode for tests
pnpm test:watch

# Type checking
pnpm typecheck
```

**Dev server will be available at:** `http://localhost:3000`

### Testing the API

```bash
# Test the /clean endpoint locally
curl -X POST http://localhost:3000/api/clean \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://techcrunch.com/2026/02/15/example-article"
  }'
```

Expected response:
```json
{
  "success": true,
  "data": {
    "markdown": "# Article Title\n\nClean content...",
    "metadata": {
      "title": "Article Title",
      "author": "John Doe",
      "publishDate": "2026-02-15T10:30:00Z",
      "readTime": 5,
      "wordCount": 1247
    }
  }
}
```

---

## 📦 Project Structure

```
cleanreader-api/
├── packages/
│   ├── core/              # Business logic (reusable)
│   │   ├── src/
│   │   │   ├── scraper.ts    # URL fetching
│   │   │   ├── cleaner.ts    # Content extraction (Readability)
│   │   │   ├── converter.ts  # HTML → Markdown
│   │   │   ├── metadata.ts   # Extract title/author/date
│   │   │   └── types.ts      # TypeScript interfaces
│   │   └── tests/            # Unit tests
│   │
│   └── functions/         # Lambda handlers
│       ├── src/
│       │   ├── clean.ts      # POST /api/clean
│       │   ├── auth.ts       # Signup/Login
│       │   └── middleware/   # Auth, rate limiting
│       └── tests/
│
├── sst.config.ts          # Infrastructure (AWS Lambda)
├── package.json
├── tsconfig.json
├── vitest.config.ts       # Test configuration
├── .env.example           # Environment variables template
├── README.md              # This file
├── SERVICES.md            # External services setup guide
└── CONTRIBUTING.md        # Contribution guidelines
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
# AWS (SST will use your AWS credentials)
# No need to set here, SST uses ~/.aws/credentials

# Supabase (Database + Auth)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Upstash Redis (Rate Limiting)
UPSTASH_REDIS_URL=https://your-redis.upstash.io
UPSTASH_REDIS_TOKEN=your-token

# Axiom.co (Logs & Monitoring)
AXIOM_TOKEN=your-axiom-token
AXIOM_DATASET=cleanreader-requests

# Stripe (Payments - optional for MVP)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

See **[SERVICES.md](./SERVICES.md)** for detailed setup instructions.

---

## 🧪 Testing

### Run Tests

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage report
pnpm test:coverage

# Run specific test file
pnpm test packages/core/tests/scraper.test.ts
```

### Test Structure

```typescript
// Example: packages/core/tests/scraper.test.ts
import { describe, it, expect } from 'vitest';
import { fetchUrl } from '../src/scraper';

describe('scraper', () => {
  it('should fetch a valid URL', async () => {
    const result = await fetchUrl('https://example.com');
    expect(result.html).toBeDefined();
    expect(result.statusCode).toBe(200);
  });

  it('should handle timeout errors', async () => {
    await expect(
      fetchUrl('https://slow-site.com', { timeout: 100 })
    ).rejects.toThrow('Timeout');
  });
});
```

---

## 🚀 Deployment

### Deploy to Production (AWS)

```bash
# Deploy to production stage
pnpm deploy

# This will:
# 1. Build TypeScript code
# 2. Create Lambda functions
# 3. Setup API Gateway
# 4. Configure environment variables
# 5. Output API endpoint URL
```

**Output:**
```
✔ Deployed:
  ApiEndpoint: https://abc123.execute-api.eu-west-1.amazonaws.com
```

### Custom Domain (Optional)

```bash
# Add custom domain to sst.config.ts
const api = new Api(stack, "api", {
  customDomain: "api.cleanreader.dev",
  // ...
});
```

---

## 📖 API Documentation

### POST /api/clean

Extract clean content from a URL.

**Request:**
```bash
curl -X POST https://api.cleanreader.dev/clean \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/article",
    "options": {
      "format": "markdown",
      "removeImages": false,
      "removeLinks": false,
      "maxLength": 50000
    }
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "markdown": "# Article Title\n\nContent...",
    "metadata": {
      "title": "Article Title",
      "author": "John Doe",
      "publishDate": "2026-02-15T10:30:00Z",
      "siteName": "Example Site",
      "readTime": 5,
      "wordCount": 1247,
      "url": "https://example.com/article",
      "excerpt": "Short summary..."
    }
  },
  "usage": {
    "requests": 47,
    "limit": 100,
    "resetAt": "2026-02-17T00:00:00Z"
  }
}
```

**Error Responses:**
- `400` - Invalid URL or request
- `401` - Invalid API key
- `429` - Rate limit exceeded
- `500` - Extraction failed

Full API docs: [docs/API.md](./docs/API.md)

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for:

- **Commit Convention** (feat:, fix:, docs:, etc.)
- **Branch Naming** (feature/*, fix/*, chore/*)
- **Code Style** (ESLint + Prettier)
- **Testing Requirements** (>80% coverage)
- **PR Process**

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(scraper): add support for JavaScript-rendered pages

Integrated Puppeteer for SPA scraping.
Fixes timeout issues with React apps.

Closes #42
```

```
fix(cleaner): handle articles without publish date

Some sites don't include structured data.
Now falls back to meta tags and URL parsing.
```

---

## 📊 Tech Stack

- **Runtime:** Node.js 20
- **Framework:** Hono.js (ultra-lightweight)
- **Infrastructure:** AWS Lambda + API Gateway (via SST)
- **Content Extraction:** Mozilla Readability
- **Markdown Conversion:** Turndown
- **Database:** Supabase (PostgreSQL)
- **Rate Limiting:** Upstash Redis
- **Monitoring:** Axiom.co
- **Payments:** Stripe
- **Testing:** Vitest
- **Language:** TypeScript

---

## 📄 License

MIT License - see [LICENSE](./LICENSE) file for details.

---

## 🔗 Links

- **Website:** https://cleanreader.dev _(coming soon)_
- **API Docs:** https://docs.cleanreader.dev _(coming soon)_
- **Twitter:** [@cleanreaderapi](https://twitter.com/cleanreaderapi) _(coming soon)_
- **Discord:** [Join our community](https://discord.gg/cleanreader) _(coming soon)_

---

## 💬 Support

- **Email:** support@cleanreader.dev
- **GitHub Issues:** [Report a bug](https://github.com/RaoulBonsso/cleanreader-api/issues)
- **Discord:** Community support (link above)

---

Built with ❤️ by [Raoul Bonsso](https://github.com/RaoulBonsso)

_Looking for an alternance in web development (Nantes/Lyon/France)_ 🚀
