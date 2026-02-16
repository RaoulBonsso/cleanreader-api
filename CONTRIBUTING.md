# Contributing to CleanReader API

Thank you for your interest in contributing! This document outlines our development workflow, coding standards, and contribution process.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Convention](#commit-convention)
- [Branch Naming](#branch-naming)
- [Code Style](#code-style)
- [Testing](#testing)
- [Pull Request Process](#pull-request-process)

---

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

---

## 🚀 Getting Started

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub
   git clone https://github.com/YOUR_USERNAME/cleanreader-api.git
   cd cleanreader-api
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   # Fill in your credentials (see SERVICES.md)
   ```

4. **Start development**
   ```bash
   pnpm dev
   ```

---

## 🔄 Development Workflow

### 1. Create a Branch

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/add-pdf-support
```

### 2. Make Changes

- Write clean, documented code
- Add tests for new features
- Update documentation if needed

### 3. Test Locally

```bash
# Run tests
pnpm test

# Type checking
pnpm typecheck

# Lint
pnpm lint
```

### 4. Commit Changes

Follow our [commit convention](#commit-convention):

```bash
git add .
git commit -m "feat(scraper): add PDF extraction support"
```

### 5. Push & Create PR

```bash
git push origin feature/add-pdf-support
# Then create Pull Request on GitHub
```

---

## 📝 Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(scraper): add timeout configuration` |
| `fix` | Bug fix | `fix(cleaner): handle missing author metadata` |
| `docs` | Documentation only | `docs(readme): update installation steps` |
| `style` | Code style (formatting, semicolons, etc.) | `style(core): fix indentation in scraper.ts` |
| `refactor` | Code refactoring | `refactor(converter): extract markdown rules` |
| `perf` | Performance improvement | `perf(scraper): cache DNS lookups` |
| `test` | Adding or updating tests | `test(cleaner): add edge case for empty content` |
| `chore` | Maintenance tasks | `chore(deps): update dependencies` |
| `ci` | CI/CD changes | `ci(github): add test workflow` |
| `build` | Build system changes | `build(sst): upgrade to SST v3` |

### Scope

The scope is optional but recommended. It should be the name of the package or module affected:

- `scraper` - URL fetching logic
- `cleaner` - Content extraction
- `converter` - Markdown conversion
- `api` - API endpoints
- `auth` - Authentication
- `ratelimit` - Rate limiting
- `db` - Database
- `docs` - Documentation
- `tests` - Testing infrastructure

### Subject

- Use imperative mood: "add" not "added" or "adds"
- Don't capitalize first letter
- No period at the end
- Keep it concise (<50 characters)

### Body (Optional)

- Explain **what** and **why**, not **how**
- Wrap at 72 characters
- Separate from subject with blank line

### Footer (Optional)

- Reference issues: `Closes #42`, `Fixes #123`
- Breaking changes: `BREAKING CHANGE: API endpoint renamed`

### Examples

**Feature:**
```
feat(scraper): add JavaScript rendering support

Integrated Puppeteer for scraping SPA websites.
Adds new option `renderJavaScript` to CleanRequest.

Closes #42
```

**Bug Fix:**
```
fix(cleaner): handle articles without publish date

Some websites don't include structured data.
Now falls back to meta tags and URL parsing.

Fixes #128
```

**Documentation:**
```
docs(api): add rate limiting examples

Added curl examples for handling 429 errors.
```

**Refactor:**
```
refactor(converter): extract turndown rules to separate file

Improves maintainability and makes rules reusable.
```

**Breaking Change:**
```
feat(api): rename endpoint from /extract to /clean

BREAKING CHANGE: The /extract endpoint has been renamed to /clean.
Update your API calls accordingly.
```

---

## 🌿 Branch Naming

### Format

```
<type>/<short-description>
```

### Types

- `feature/` - New features
- `fix/` - Bug fixes
- `hotfix/` - Urgent production fixes
- `refactor/` - Code refactoring
- `docs/` - Documentation updates
- `test/` - Test additions or updates
- `chore/` - Maintenance tasks

### Examples

```
feature/add-pdf-support
fix/timeout-error-handling
hotfix/critical-memory-leak
refactor/extract-metadata-logic
docs/update-api-examples
test/add-scraper-edge-cases
chore/upgrade-dependencies
```

### Rules

- Use lowercase
- Use hyphens (not underscores or spaces)
- Be descriptive but concise
- Don't include issue numbers (put in commits instead)

---

## 🎨 Code Style

### TypeScript

- **Strict mode:** Always use TypeScript strict mode
- **No `any`:** Avoid `any` type, use `unknown` if needed
- **Explicit types:** Define function return types explicitly
- **Interfaces over types:** Prefer interfaces for object shapes

**Good:**
```typescript
interface CleanRequest {
  url: string;
  options?: CleanOptions;
}

async function fetchUrl(url: string): Promise<FetchResult> {
  // ...
}
```

**Bad:**
```typescript
async function fetchUrl(url: any) {
  // ...
}
```

### Naming Conventions

- **Files:** `kebab-case.ts` (e.g., `scraper.ts`, `api-client.ts`)
- **Classes:** `PascalCase` (e.g., `ContentExtractor`)
- **Functions:** `camelCase` (e.g., `fetchUrl`, `convertToMarkdown`)
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `DEFAULT_TIMEOUT`)
- **Interfaces:** `PascalCase` (e.g., `CleanRequest`, `ArticleMetadata`)

### Documentation

**JSDoc for public APIs:**

```typescript
/**
 * Fetches HTML content from a URL.
 *
 * @param url - The URL to fetch
 * @param options - Optional fetch configuration
 * @returns Promise resolving to fetch result with HTML and metadata
 * @throws {Error} If URL is invalid or fetch fails
 *
 * @example
 * ```typescript
 * const result = await fetchUrl('https://example.com');
 * console.log(result.html);
 * ```
 */
export async function fetchUrl(
  url: string,
  options?: FetchOptions
): Promise<FetchResult> {
  // ...
}
```

**Inline comments for complex logic:**

```typescript
// Calculate read time based on average reading speed (200 words/min)
const readTime = Math.ceil(wordCount / 200);

// Fallback to URL parsing if publish date not in metadata
const publishDate = metadata.date || extractDateFromUrl(url);
```

### Formatting

We use **Prettier** for automatic formatting:

```bash
pnpm format
```

**Config (`.prettierrc`):**
```json
{
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true,
  "printWidth": 80
}
```

### Linting

We use **ESLint** for code quality:

```bash
pnpm lint
pnpm lint:fix
```

**Rules:**
- No unused variables
- No console.log in production code (use logger)
- Prefer `const` over `let`
- Async functions must use `await` or return Promise

---

## 🧪 Testing

### Test Requirements

- **New features:** Must include tests
- **Bug fixes:** Must include regression test
- **Coverage:** Maintain >80% code coverage
- **Edge cases:** Test error conditions

### Test Structure

```typescript
// packages/core/tests/scraper.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchUrl } from '../src/scraper';

describe('scraper', () => {
  describe('fetchUrl', () => {
    it('should fetch a valid URL', async () => {
      const result = await fetchUrl('https://example.com');
      
      expect(result).toBeDefined();
      expect(result.html).toContain('<!DOCTYPE html>');
      expect(result.statusCode).toBe(200);
      expect(result.url).toBe('https://example.com');
    });

    it('should follow redirects', async () => {
      const result = await fetchUrl('http://example.com');
      
      // HTTP redirects to HTTPS
      expect(result.url).toBe('https://example.com');
    });

    it('should respect timeout option', async () => {
      await expect(
        fetchUrl('https://slow-website.com', { timeout: 100 })
      ).rejects.toThrow('Timeout');
    });

    it('should handle DNS errors', async () => {
      await expect(
        fetchUrl('https://non-existent-domain-xyz123.com')
      ).rejects.toThrow('DNS lookup failed');
    });
  });
});
```

### Running Tests

```bash
# All tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage

# Specific file
pnpm test scraper.test.ts

# Update snapshots
pnpm test -- -u
```

### Mocking

Use Vitest's mocking for external dependencies:

```typescript
import { vi } from 'vitest';
import axios from 'axios';

vi.mock('axios');

it('should handle HTTP errors', async () => {
  vi.mocked(axios.get).mockRejectedValue(new Error('500 Server Error'));
  
  await expect(fetchUrl('https://example.com')).rejects.toThrow('500');
});
```

---

## 🔍 Pull Request Process

### Before Submitting

- [ ] Tests pass locally (`pnpm test`)
- [ ] Type checking passes (`pnpm typecheck`)
- [ ] Linting passes (`pnpm lint`)
- [ ] Code is formatted (`pnpm format`)
- [ ] Documentation updated if needed
- [ ] CHANGELOG.md updated (for significant changes)

### PR Title

Follow commit convention:

```
feat(scraper): add PDF extraction support
```

### PR Description Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature causing existing functionality to break)
- [ ] Documentation update

## How Has This Been Tested?
Describe tests you ran and how to reproduce.

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing unit tests pass locally
- [ ] Any dependent changes have been merged

## Screenshots (if applicable)
Add screenshots to help explain your changes.

## Related Issues
Closes #42
```

### Review Process

1. **Automated Checks:** CI runs tests, linting, type checking
2. **Code Review:** Maintainer reviews code quality and design
3. **Feedback:** Address review comments
4. **Approval:** Once approved, PR is merged
5. **Deploy:** Changes are deployed to staging/production

### Merge Strategy

- **Squash and merge:** For feature branches
- **Rebase and merge:** For hotfixes
- **Regular merge:** For large refactors (preserves history)

---

## 🎯 First-Time Contributors

**Good First Issues:**
- Look for issues labeled `good first issue`
- Documentation improvements
- Adding tests
- Fixing typos

**Questions?**
- Open an issue with label `question`
- Join our Discord (link in README)
- Email: support@cleanreader.dev

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to CleanReader API! 🚀
