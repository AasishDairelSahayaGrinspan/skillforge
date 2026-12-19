# SkillForge — The Open Skills Directory for Coding Agents

Discover, inspect, and install **46 portable `SKILL.md` skills** across **8 coding agents** — with exact CLI install commands, runtime tool mappings, per-agent install paths, and a one-click **Give to AI Agent** install prompt.

**Live Site:** https://aasishdairelsahayagrinspan.github.io/skill-market-place/

## Supported Coding Agents
- **Claude Code** (`claude-code`)
- **OpenAI Codex** (`openai-codex`)
- **GitHub Copilot** (`github-copilot`)
- **Cursor** (`cursor`)
- **Google Antigravity** (`antigravity`)
- **Windsurf Cascade** (`windsurf`)
- **Cline / Roo Code** (`cline`)
- **OpenCode** (`opencode`)

## Install All Skills (via `npx skills`)

```bash
npx skills add anthropics/skills -y
npx skills add vercel-labs/agent-skills -y
npx skills add github/awesome-copilot -y
npx skills add cloudflare/skills -y
npx skills add obra/superpowers -y
npx skills add supabase/agent-skills -y
npx skills add supabase-community/agent-skills -y
npx skills add remotion-dev/skills -y
npx skills add expo/skills -y
npx skills add facebookresearch/code-proof -y
npx skills add metalagman/agent-skills -y
npx skills add rdleclerc/agentic-uber-skills -y
```

## Indexed Skills (46 Skills · 12 Repositories)

### `anthropics/skills` (10)
- **Frontend Design** (`frontend-design`)
- **Web App Testing** (`webapp-testing`)
- **MCP Builder** (`mcp-builder`)
- **CLI Tool Harnesses** (`cli-tool-harnesses`)
- **ADR & System Design** (`adr-system-design`)
- **Document Skills: PDF & DOCX** (`document-skills-pdf-docx`)
- **Spreadsheet XLSX Modeling** (`spreadsheet-xlsx-modeling`)
- **Skill Creator** (`skill-creator`)
- **Multi-Agent Worktree Orchestrator** (`multi-agent-worktree-orchestrator`) *(community)*
- **Presentation Deck Builder (PPTX)** (`pptx`)

### `vercel-labs/agent-skills` (9)
- **Web Design Guidelines** (`web-design-guidelines`)
- **React Best Practices** (`react-best-practices`)
- **Accessibility WCAG Audit** (`accessibility-wcag-audit`)
- **Preview Deploy Diagnostics** (`preview-deploy-diagnostics`)
- **Find Skills** (`find-skills`)
- **Vercel Composition Patterns** (`vercel-composition-patterns`)
- **Vercel React Native Skills** (`vercel-react-native-skills`)
- **React View Transitions** (`vercel-react-view-transitions`)
- **Deploy to Vercel** (`deploy-to-vercel`)

### `github/awesome-copilot` (9)
- **Vitest Unit Architect** (`vitest-unit-architect`)
- **OpenAPI SDK Integrator** (`openapi-sdk-integrator`)
- **Acquire Codebase Knowledge** (`acquire-codebase-knowledge`)
- **Agent Readiness Score** (`agent-readiness-score`)
- **Prisma & Drizzle Migrations** (`prisma-drizzle-migrations`)
- **GraphQL & REST API Hardening** (`graphql-rest-api-hardening`) *(community)*
- **GitHub Actions CI Doctor** (`github-actions-ci-doctor`)
- **Docker Container Hardening** (`docker-container-hardening`)
- **Mermaid Architecture Diagrams** (`mermaid-architecture-diagrams`)

### `cloudflare/skills` (7)
- **Cloudflare Workers & Edge** (`cloudflare-workers`)
- **Cloudflare Wrangler CLI** (`wrangler`)
- **Cloudflare App Bootstrap** (`cloudflare-app-bootstrap`)
- **Cloudflare One (Zero Trust)** (`cloudflare-one`)
- **Cloudflare Web Perf Audit** (`web-perf`)
- **Cloudflare Security Audit** (`security-audit`)
- **AI Agents on Cloudflare** (`building-ai-agent-on-cloudflare`)

### `obra/superpowers` (3)
- **Systematic Debugging** (`systematic-debugging`)
- **Test-Driven Development** (`test-driven-development`)
- **Socratic Design Brainstorming** (`brainstorming`)

### `supabase/agent-skills` (2)
- **Supabase & Postgres Best Practices** (`supabase-postgres-best-practices`)
- **Supabase Core** (`supabase`)

### `supabase-community/agent-skills` (1)
- **Postgres Query Optimizer** (`postgres-query-optimizer`)

### `remotion-dev/skills` (1)
- **Remotion Programmatic Video** (`remotion-best-practices`)

### `expo/skills` (1)
- **Expo Router & Native Design** (`expo-app-design`)

### `facebookresearch/code-proof` (1)
- **Code Proof (Lean 4)** (`code-proof`)

### `metalagman/agent-skills` (1)
- **Uber Go Style Guide** (`go-uber-style-guide`) *(community)*

### `rdleclerc/agentic-uber-skills` (1)
- **Agentic Uber Workflows** (`agentic-uber-skills`) *(community)*

## Local Development

```bash
pnpm install
pnpm run dev
pnpm run typecheck
pnpm run build
```

## Keyboard Shortcuts
- `⌘K` / `Ctrl+K` or `/` — Quick search across skills
- `F` — Toggle fullscreen

## Deployment
Automatically built and deployed to GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main`.
