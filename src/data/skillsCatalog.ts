import type { SkillItem } from '../types/marketplace';

export const SKILLS_CATALOG: SkillItem[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // Frontend & UI
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-frontend-design',
    slug: 'frontend-design',
    name: 'Frontend Design',
    tagline: 'Build interfaces with a deliberate point of view instead of default template taste.',
    description:
      'Guides a coding agent through choosing a distinct visual direction, typography pairing, color system, spacing rhythm, and interaction details before writing UI code. It pushes past generic dashboard layouts toward interfaces with a clear hierarchy, purposeful motion, and production-ready responsive behavior, then checks contrast and type scale before handoff.',
    category: 'frontend-ui',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    featured: true,
    popularityLabel: '48k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/typography-and-color.md', 'references/motion-and-interaction.md', 'scripts/check-contrast.mjs', 'assets/design-brief-template.md'],
    triggerExamples: [
      'Design a distinctive landing page for a developer tool',
      'Make this dashboard feel less like a generic admin template',
      'Pick a typography, spacing, and color system for our new product site',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['ui-design', 'typography', 'color-systems', 'landing-pages', 'design-taste', 'css'],
    skillMdPreview: `---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with intentional typography, color, layout, and motion instead of generic template defaults. Use when designing or redesigning pages, components, or design systems.
---

# Frontend Design

## When to Activate

- Building a new landing page, marketing site, portfolio, or product surface.
- Redesigning an existing screen that feels generic, cramped, or visually flat.
- Establishing typography, color, spacing, and motion tokens for a project.

## Design Principles

1. Commit to one clear aesthetic direction and carry it through every element.
2. Use type scale and weight contrast for hierarchy before reaching for boxes or borders.
3. Choose a restrained palette with a deliberate accent and verify contrast ratios.
4. Design mobile and desktop layouts together; never let a grid collapse awkwardly.
5. Add motion only where it clarifies state, focus, or spatial relationships.

## Step-by-Step Procedure

1. Inspect the existing app, component library, and design tokens. Note framework, styling approach, and constraints.
2. Write a two-sentence design brief: audience, mood, and the one thing a visitor should remember.
3. Define tokens for color, type scale, spacing, radii, shadows, and easing. Keep them in one shared location.
4. Build the layout structure first with real or realistic copy, then layer visual polish.
5. Implement responsive breakpoints and verify touch targets, focus rings, and reduced-motion behavior.
6. Run the contrast and accessibility checks in scripts/check-contrast.mjs.
7. Review screenshots at desktop and mobile widths and remove any decorative element that does not support the brief.

## Guardrails

- Avoid default system font stacks, purple-on-white gradients, and interchangeable card grids unless the brief calls for them.
- Do not introduce a new UI library without checking whether existing primitives can do the job.
- Keep decorative motion subtle and respect prefers-reduced-motion.
`,
  },
  {
    id: 'skill-web-design-guidelines',
    slug: 'web-design-guidelines',
    name: 'Web Design Guidelines',
    tagline: 'Audit interfaces against modern usability, accessibility, and responsive layout standards.',
    description:
      'A review skill that evaluates pages and components against a practical checklist covering semantic HTML, keyboard access, color contrast, responsive layout, form states, and perceived performance. The agent inspects source and rendered output, ranks findings by user impact, and proposes targeted fixes rather than a full rewrite.',
    category: 'frontend-ui',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Vercel Agent Skills',
    verified: true,
    featured: true,
    popularityLabel: '31k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf'],
    requiredTools: ['file-read-edit', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/accessibility-checklist.md', 'references/responsive-layout-rules.md', 'references/performance-budget.md', 'scripts/audit-html.mjs'],
    triggerExamples: [
      'Review this page against modern web design guidelines',
      'Audit our marketing site for layout and accessibility issues',
      'Check spacing, type scale, and contrast before we ship',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['design-review', 'accessibility', 'responsive-design', 'ux-audit', 'html', 'performance'],
    skillMdPreview: `---
name: web-design-guidelines
description: Review web interfaces for accessibility, responsive layout, interaction states, typography, and performance issues, then return prioritized fixes. Use when auditing or polishing pages, components, or design systems.
---

# Web Design Guidelines

## When to Activate

- A user asks for a UI review, design audit, or accessibility check.
- A page was just built or redesigned and needs a quality pass.
- Layout bugs, overlapping text, or inconsistent spacing are reported.

## Review Checklist

1. Semantics: headings are ordered, landmarks exist, buttons and links are used correctly.
2. Keyboard: every interactive element is reachable, focus is visible, and modals trap focus.
3. Contrast: body text meets 4.5:1 and large text meets 3:1 against its actual background.
4. Responsive: test 360px, 768px, and 1280px widths for overflow, clipping, and unreadable lines.
5. States: loading, empty, error, disabled, and hover states are all designed.
6. Forms: labels are associated, errors are announced, and inputs use appropriate types and autocomplete.
7. Performance: images have dimensions, below-the-fold media is lazy, and fonts avoid layout shift.

## Step-by-Step Procedure

1. Locate the relevant components, styles, and tokens.
2. Inspect the markup and CSS for each checklist area. Capture concrete file and line references.
3. Run scripts/audit-html.mjs on built pages when a dev server or static build is available.
4. Classify each finding as Critical, Major, or Minor and explain the user impact in one sentence.
5. Apply targeted fixes unless the user asked for a report only.
6. Re-check the changed areas and summarize what remains.

## Output Format

Return a short table of findings with location, severity, issue, and recommended fix, followed by a one-paragraph overall assessment.
`,
  },
  {
    id: 'skill-react-best-practices',
    slug: 'react-best-practices',
    name: 'React Best Practices',
    tagline: 'Eliminate waterfalls, unnecessary client bundles, and brittle state in React and Next.js apps.',
    description:
      'Reviews and refactors React and Next.js code for server-first data fetching, minimal client boundaries, stable keys, correct effect usage, and composition patterns that avoid prop drilling. It includes rules for Server Components, Suspense boundaries, bundle size, and common hydration or race-condition bugs.',
    category: 'frontend-ui',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Vercel Agent Skills',
    verified: true,
    featured: true,
    popularityLabel: '27k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell'],
    bundledAssets: ['SKILL.md', 'rules/server-components.md', 'rules/client-boundaries.md', 'rules/data-fetching.md', 'references/migration-checklist.md'],
    triggerExamples: [
      'Refactor this React component to keep the client bundle small',
      'Review our Next.js App Router data fetching for waterfalls',
      'Fix a useEffect race condition in this search form',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['react', 'nextjs', 'server-components', 'performance', 'hooks', 'state-management'],
    skillMdPreview: `---
name: react-best-practices
description: Review and refactor React and Next.js applications for server-first rendering, minimal client boundaries, race-free effects, bundle efficiency, and maintainable component composition. Use when writing, reviewing, or debugging React code.
---

# React Best Practices

## When to Activate

- Writing or reviewing React components, hooks, or Next.js routes.
- Investigating hydration errors, stale closures, or unnecessary re-renders.
- Reducing JavaScript shipped to the browser or removing request waterfalls.

## Core Rules

1. Start with Server Components. Add "use client" only to the smallest leaf that needs state, effects, or browser APIs.
2. Fetch data in parallel on the server and pass promises down where useful instead of awaiting sequentially in nested components.
3. Derive state during render instead of syncing it with effects whenever possible.
4. Every effect must clean up subscriptions and guard against out-of-order async responses.
5. Keep list keys stable and never use array indexes for reorderable lists.
6. Lift shared state to the closest common ancestor or use composition; avoid context for rapidly changing values.

## Step-by-Step Procedure

1. Read the component tree and identify client boundaries and data dependencies.
2. Trace each effect and event handler for stale closures, missing cleanup, and redundant state.
3. Check imports from heavy libraries and move them behind server code or dynamic imports when appropriate.
4. Refactor one concern at a time and preserve public props unless a change is agreed.
5. Run the type checker, tests, and production build to confirm bundle and hydration behavior.
6. Summarize which rules were violated and what changed.

## Guardrails

- Do not add memoization by default; measure or identify a concrete render problem first.
- Avoid disabling Strict Mode or lint rules to silence symptoms.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // Testing & QA
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-webapp-testing',
    slug: 'webapp-testing',
    name: 'Web App Testing',
    tagline: 'Drive a real browser to verify flows, capture screenshots, and debug UI behavior.',
    description:
      'Teaches an agent to launch or attach to a running web application with Playwright, inspect the rendered DOM, exercise user flows, and collect screenshots and console errors as evidence. It covers server lifecycle helpers, resilient selectors, waiting strategies, and how to report reproduction steps for failing frontend behavior.',
    category: 'testing-qa',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    featured: true,
    popularityLabel: '36k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'antigravity'],
    requiredTools: ['browser-playwright', 'bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'scripts/with_server.py', 'scripts/inspect_page.py', 'references/playwright-patterns.md', 'examples/login-flow.spec.ts'],
    triggerExamples: [
      'Test the signup flow in the running app and screenshot any failures',
      'Verify the checkout modal works end to end',
      'Debug why clicking this button does nothing in the browser',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['playwright', 'e2e-testing', 'browser-automation', 'qa', 'screenshots', 'debugging'],
    skillMdPreview: `---
name: webapp-testing
description: Interact with a running web application through browser automation to test flows, inspect DOM state, capture screenshots, and diagnose frontend bugs. Use when verifying UI behavior end to end in a real browser.
---

# Web App Testing

## When to Activate

- A feature needs end-to-end verification in a real browser.
- A user reports a visual or interaction bug that source inspection cannot explain.
- Tests must capture screenshots, console logs, or network failures as evidence.

## Step-by-Step Procedure

1. Identify the app URL and how to start it. Check package.json scripts and existing Playwright config.
2. If the app is not running, start it with scripts/with_server.py or the project dev command and wait for the health endpoint.
3. Navigate with Playwright and inspect the accessibility tree or DOM before choosing selectors. Prefer role-based and label-based locators.
4. Exercise the exact user flow step by step. Assert visible outcomes instead of arbitrary timeouts.
5. Collect console errors, failed network requests, and screenshots at each failure point.
6. When a bug is confirmed, capture a minimal reproduction and a screenshot, then inspect the relevant component if asked to fix it.
7. For enduring coverage, encode the flow as a Playwright test under the project test directory and run it.

## Verification Rules

- Always wait for specific state, never a fixed sleep.
- Do not dismiss or hide errors to make a flow pass.
- Report the URL, steps taken, expected result, actual result, and evidence path.

## Output Format

Return a concise pass/fail summary per step, followed by any captured artifacts and a suggested fix when source review is requested.
`,
  },
  {
    id: 'skill-vitest-unit-architect',
    slug: 'vitest-unit-architect',
    name: 'Vitest Unit Architect',
    tagline: 'Design fast, behavior-focused Vitest suites with sensible mocks and meaningful coverage.',
    description:
      'Helps agents plan and write unit and component tests with Vitest and Testing Library. It focuses on observable behavior over implementation details, recommends dependency injection or minimal mocks over deep module mocking, targets branch coverage on risky logic, and runs the suite to confirm tests fail for the right reasons before passing.',
    category: 'testing-qa',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '9.8k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/mocking-strategies.md', 'references/coverage-targets.md', 'templates/component.test.tsx', 'scripts/run-coverage.sh'],
    triggerExamples: [
      'Write Vitest tests for this date utility covering its edge cases',
      'Add tests for the cart reducer and its discount rules',
      'Find risky untested branches in src/billing and cover them',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['vitest', 'unit-testing', 'testing-library', 'mocks', 'coverage', 'typescript'],
    skillMdPreview: `---
name: vitest-unit-architect
description: Plan and write maintainable Vitest unit and component tests that assert observable behavior, mock only at boundaries, and cover risky branches. Use when adding tests, raising coverage, or fixing flaky unit tests.
---

# Vitest Unit Architect

## When to Activate

- New logic or components need unit tests.
- Existing tests are brittle, slow, or assert implementation details.
- Coverage needs to increase in a high-risk module.

## Testing Principles

1. Name tests by behavior and expected outcome, not by function name alone.
2. Assert outputs and user-visible effects; avoid snapshotting large trees by default.
3. Mock at network, time, filesystem, and third-party service boundaries. Do not mock the module under test.
4. Cover the happy path, boundary inputs, error paths, and concurrency or ordering risks.
5. Use fake timers and deterministic factories for dates, IDs, and randomness.

## Step-by-Step Procedure

1. Read the target module and its callers. Identify the public contract and external boundaries.
2. Check existing test setup, factories, and Vitest config. Reuse established helpers.
3. List scenarios in a short plan, prioritizing branches with real failure consequences.
4. Write tests in small groups. For bug fixes, add a failing regression test first and confirm it fails for the expected reason.
5. Run the focused test file with vitest run, then the full unit suite.
6. Run scripts/run-coverage.sh and inspect uncovered branches that matter.

## Guardrails

- Never weaken assertions or delete tests merely to make the suite green.
- Keep each test independent; reset mocks and modules between cases.
- Prefer realistic test data over excessively broad mocks.
`,
  },
  {
    id: 'skill-accessibility-wcag-audit',
    slug: 'accessibility-wcag-audit',
    name: 'Accessibility WCAG Audit',
    tagline: 'Find and fix WCAG 2.2 AA barriers across keyboard, screen reader, contrast, and motion.',
    description:
      'A structured accessibility audit skill that combines automated axe checks with manual keyboard and screen-reader reasoning against WCAG 2.2 AA success criteria. The agent maps each violation to the relevant criterion and ARIA authoring practice, fixes markup and interaction patterns, and records remediation evidence.',
    category: 'testing-qa',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Vercel Agent Skills',
    verified: true,
    popularityLabel: '14k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'antigravity'],
    requiredTools: ['browser-playwright', 'file-read-edit', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/wcag-22-checklist.md', 'references/aria-patterns.md', 'scripts/run-axe.mjs', 'assets/audit-report-template.md'],
    triggerExamples: [
      'Audit the pricing page for WCAG 2.2 AA issues',
      'Check keyboard navigation in our dropdown menu',
      'Find and fix color-contrast failures across the app',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['accessibility', 'wcag', 'aria', 'keyboard-navigation', 'axe', 'screen-reader'],
    skillMdPreview: `---
name: accessibility-wcag-audit
description: Audit web interfaces against WCAG 2.2 AA using automated checks plus manual keyboard, focus, and semantic review, then apply or report prioritized fixes. Use when reviewing accessibility or fixing a11y bugs.
---

# Accessibility WCAG Audit

## When to Activate

- A page, flow, or component needs an accessibility review.
- A specific barrier is reported: keyboard trap, missing label, focus loss, poor contrast, or confusing screen-reader output.
- Preparing for an accessibility compliance check.

## Audit Areas

1. Perceivable: text alternatives, captions, contrast, resize and reflow, no reliance on color alone.
2. Operable: full keyboard access, logical focus order, visible focus, skip links, no keyboard traps, target size.
3. Understandable: page language, consistent navigation, descriptive labels, inline error identification and suggestions.
4. Robust: valid semantic structure, correct ARIA roles and states, status messages announced politely.
5. Motion: respect prefers-reduced-motion and avoid unrequested auto-playing media.

## Step-by-Step Procedure

1. Identify the pages and components in scope and how to render them.
2. Run scripts/run-axe.mjs against each route or component when a server or built output is available.
3. Walk every interactive flow with keyboard only. Record focus order, visibility, and escape paths.
4. Inspect custom widgets against the matching ARIA authoring pattern. Prefer native elements where possible.
5. Check computed contrast for text, icons, borders, and focus indicators in every theme.
6. Fix issues at the source, then re-run automated checks and the keyboard walkthrough.
7. Report findings with WCAG criterion, severity, location, and remediation status.

## Guardrails

- Do not add ARIA to compensate for broken semantics without fixing the underlying element.
- Automated scans do not replace manual keyboard and reading-order checks.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // MCP & Tooling
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-mcp-builder',
    slug: 'mcp-builder',
    name: 'MCP Builder',
    tagline: 'Design and ship Model Context Protocol servers with clear tools, schemas, and tests.',
    description:
      'Walks an agent through building high-quality MCP servers in TypeScript or Python: choosing the right transport, modeling tools around user intents, writing precise JSON Schemas and descriptions, handling pagination and errors, adding evaluation prompts, and testing tool calls against the protocol directly.',
    category: 'mcp-tooling',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    featured: true,
    popularityLabel: '22k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'cline', 'windsurf'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search', 'mcp-client', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/mcp-protocol.md', 'references/tool-design.md', 'templates/server-ts/package.json', 'scripts/test_tools.py'],
    triggerExamples: [
      'Scaffold an MCP server that exposes our ticketing API',
      'Review my MCP tool schemas for clear descriptions and errors',
      'Convert this REST client into a reusable MCP server',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['mcp', 'model-context-protocol', 'tool-use', 'typescript', 'python', 'json-schema'],
    skillMdPreview: `---
name: mcp-builder
description: Build, review, and test Model Context Protocol servers and clients with well-scoped tools, strict input schemas, actionable errors, and protocol-level verification. Use when creating or improving MCP integrations.
---

# MCP Builder

## When to Activate

- Creating a new MCP server for an API, database, or local workflow.
- Improving existing MCP tools that are confusing, too broad, or unreliable.
- Debugging transport, schema validation, or tool invocation issues.

## Tool Design Principles

1. Model tools around tasks a user would ask for, not one wrapper per raw endpoint.
2. Give every tool a specific name, a description of when to use it, and a strict input schema with constraints and examples.
3. Return structured, concise results. Include identifiers needed for follow-up calls.
4. Make failures actionable: say what was wrong, what was expected, and what the caller can try next.
5. Support pagination or filters for large result sets and bound output size.

## Step-by-Step Procedure

1. Inspect the target API or codebase. List the key user workflows and the minimal set of tools needed.
2. Choose the SDK and transport that fit the deployment: stdio for local tools, streamable HTTP for hosted services.
3. Configure the server with a clear capability declaration and error handling at the protocol boundary.
4. Implement tools with runtime input validation and timeouts on outbound requests.
5. Write protocol-level tests using the MCP client that initialize the session, list tools, and call each happy and error path.
6. Add a README with configuration snippets for major MCP clients and examples of each tool call.

## Guardrails

- Never expose secrets through tool outputs or logs.
- Do not overload a single tool with dozens of unrelated modes; split or add a follow-up tool instead.
- Confirm destructive operations require explicit confirmation and narrow scope.
`,
  },
  {
    id: 'skill-openapi-sdk-integrator',
    slug: 'openapi-sdk-integrator',
    name: 'OpenAPI SDK Integrator',
    tagline: 'Turn OpenAPI specs and third-party SDKs into typed, resilient integrations.',
    description:
      'Guides agents through reading OpenAPI and SDK documentation, generating or writing typed clients, and wrapping third-party libraries with consistent timeouts, retries with backoff, pagination, rate-limit handling, and normalized errors. It emphasizes validating assumptions against the actual spec rather than guessing endpoint shapes.',
    category: 'mcp-tooling',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '7.4k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/openapi-generation.md', 'references/retry-and-pagination.md', 'templates/client-wrapper.ts', 'scripts/validate-spec.mjs'],
    triggerExamples: [
      'Generate a typed client from this OpenAPI 3.1 spec',
      'Wrap the Stripe SDK with retries and idempotency keys',
      'Audit our API integration for missing timeouts and pagination',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['openapi', 'sdk', 'api-client', 'typescript', 'retries', 'pagination', 'integration'],
    skillMdPreview: `---
name: openapi-sdk-integrator
description: Integrate external APIs using OpenAPI specifications or official SDKs, producing typed clients with timeouts, retries, pagination, rate-limit handling, and normalized errors. Use when building or reviewing API integrations.
---

# OpenAPI SDK Integrator

## When to Activate

- Adding a third-party API integration to a codebase.
- Generating or reviewing a client from an OpenAPI or Swagger document.
- Fixing integration bugs around timeouts, retries, pagination, or error mapping.

## Integration Checklist

1. Confirm the source of truth: a pinned OpenAPI spec, an official SDK version, or current docs.
2. Configure per-request timeouts and cancellation support.
3. Retry only idempotent or safely retryable failures with exponential backoff and jitter.
4. Handle rate-limit headers and surface retry-after information to callers.
5. Normalize errors into a small set of typed categories: validation, authentication, not found, rate limited, transient, and unknown.
6. Implement pagination explicitly and guard against unbounded loops.
7. Keep credentials in environment configuration and redact them from logs.

## Step-by-Step Procedure

1. Locate or fetch the API specification and record its version.
2. Run scripts/validate-spec.mjs or the project generator to confirm the spec is valid.
3. Inspect existing HTTP utilities and error types so the new client fits the codebase.
4. Generate or write types from the spec. Do not hand-craft response shapes when a schema exists.
5. Wrap low-level calls in a small service layer that adds retries, timeouts, and domain-friendly return values.
6. Add tests using recorded fixtures or a mock server for success, validation error, rate-limit, and transient failure cases.

## Guardrails

- Do not retry non-idempotent POST requests unless the API supports idempotency keys.
- Never invent undocumented endpoints or fields; verify against the spec or docs.
`,
  },
  {
    id: 'skill-cli-tool-harnesses',
    slug: 'cli-tool-harnesses',
    name: 'CLI Tool Harnesses',
    tagline: 'Wrap long-running or risky commands in safe, scriptable, agent-friendly CLI harnesses.',
    description:
      'Shows an agent how to build small CLI wrappers and harnesses around existing tools and scripts with predictable exit codes, structured JSON output, streamed logs, dry-run and confirmation modes, environment validation, and smoke tests. Ideal for turning ad hoc shell workflows into reliable commands agents can call repeatedly.',
    category: 'mcp-tooling',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    popularityLabel: '6.1k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'opencode', 'cursor', 'windsurf', 'cline'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/cli-ux-principles.md', 'templates/bin/tool.ts', 'scripts/smoke-test.sh'],
    triggerExamples: [
      'Build a CLI that wraps our internal deploy script',
      'Add --json, --dry-run, and proper exit codes to this tool',
      'Design a safe harness for a long-running lint command',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['cli', 'shell', 'tooling', 'automation', 'exit-codes', 'json-output', 'developer-experience'],
    skillMdPreview: `---
name: cli-tool-harnesses
description: Build reliable CLI wrappers and command harnesses with clear flags, structured output, safe defaults, timeouts, and smoke tests for agent and human use. Use when packaging scripts or commands into reusable tools.
---

# CLI Tool Harnesses

## When to Activate

- A shell workflow is run repeatedly and needs a stable interface.
- An existing script lacks error handling, structured output, or dry-run support.
- Agents or CI need a command with predictable exit codes and parseable results.

## Harness Contract

1. Exit 0 on success, 1 on operational failure, 2 on invalid usage, and preserve upstream codes when meaningful.
2. Send machine-readable output to stdout with --json and human progress to stderr.
3. Provide --dry-run for anything that mutates files, infrastructure, or remote state.
4. Validate required environment variables and tool versions before starting work.
5. Apply timeouts and clean up child processes and temporary files on failure or interruption.
6. Document every flag, example invocation, and known limitation in --help.

## Step-by-Step Procedure

1. Read the underlying script or command. Identify inputs, side effects, failure modes, and output consumers.
2. Define the CLI surface: subcommands, flags, defaults, and exit code mapping.
3. Implement argument parsing and validation before any side effect occurs.
4. Wrap the core command, stream or capture logs deliberately, and translate failures into concise diagnostics.
5. Add a smoke test script that covers help output, a successful dry run, an invalid input, and a simulated failure.
6. Write usage examples for both humans and agents, including the JSON output shape.

## Guardrails

- Never pass unsanitized user input into shell strings; use argument arrays.
- Destructive actions require explicit flags and should print the exact target before proceeding.
- Do not hide stderr from failing child commands in diagnostics.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // Architecture & Docs
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-acquire-codebase-knowledge',
    slug: 'acquire-codebase-knowledge',
    name: 'Acquire Codebase Knowledge',
    tagline: 'Map an unfamiliar repository quickly: entry points, modules, data flow, and conventions.',
    description:
      'A systematic onboarding skill for exploring unknown codebases before making changes. The agent inventories the repository structure, reads manifests and configuration, traces entry points and request flows, identifies conventions and test commands, and produces a concise codebase map with file references so subsequent work is grounded in evidence.',
    category: 'architecture-docs',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    featured: true,
    popularityLabel: '18k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['code-search', 'file-read-edit', 'bash-shell', 'subagents'],
    bundledAssets: ['SKILL.md', 'references/architecture-mapping.md', 'references/entrypoint-tracing.md', 'templates/codebase-map.md', 'scripts/repo-stats.sh'],
    triggerExamples: [
      'Explain how authentication works in this unfamiliar repo',
      'Map the modules, entry points, and data flow of this codebase',
      'Onboard me to this repository before I fix the build bug',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['codebase-analysis', 'onboarding', 'architecture', 'code-navigation', 'documentation', 'repo-map'],
    skillMdPreview: `---
name: acquire-codebase-knowledge
description: Systematically explore an unfamiliar repository to map its architecture, entry points, data flow, conventions, and commands before making changes. Use when onboarding to a codebase or investigating how a feature works.
---

# Acquire Codebase Knowledge

## When to Activate

- Starting work in a repository or area of code you have not seen before.
- Asked to explain how a feature, subsystem, or request flow works.
- A bug spans several modules and you need an accurate mental model first.

## Exploration Order

1. Top-level layout, README, manifests, lockfiles, and workspace configuration.
2. Build, test, lint, and run scripts. Note which commands are safe to execute.
3. Entry points: servers, route handlers, CLI mains, workers, scheduled jobs, and UI roots.
4. Boundaries between modules: shared packages, services, database access, and external APIs.
5. Conventions: naming, error handling, logging, configuration, and test patterns.
6. History when useful: recent commits and blame around the area of interest.

## Step-by-Step Procedure

1. Run scripts/repo-stats.sh or list directories to get a size and language overview.
2. Read the root documentation and configuration files completely.
3. Use code search to locate the specific feature or symbol and trace callers and callees.
4. Follow one representative request or data path from entry point to persistence and back.
5. Record each important file path with a one-line responsibility and note uncertainties explicitly.
6. Produce the codebase map using templates/codebase-map.md, including a suggested reading order.

## Guardrails

- Verify claims by reading files; do not infer behavior from folder names alone.
- Mark unverified assumptions clearly instead of presenting them as facts.
- Prefer focused reading over dumping large files into notes.
`,
  },
  {
    id: 'skill-agent-readiness-score',
    slug: 'agent-readiness-score',
    name: 'Agent Readiness Score',
    tagline: 'Grade how effectively coding agents can build, test, and verify changes in a repository.',
    description:
      'Evaluates a repository on agent-friendliness: deterministic setup, fast feedback loops, clear project instructions, test coverage signals, guardrails against destructive actions, and discoverable conventions. It produces a scored scorecard with prioritized improvements such as an AGENTS.md, setup script, lint and typecheck commands, and targeted automation.',
    category: 'architecture-docs',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '5.2k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf'],
    requiredTools: ['code-search', 'file-read-edit', 'bash-shell', 'git-vcs'],
    bundledAssets: ['SKILL.md', 'references/readiness-rubric.md', 'scripts/scan-repo.mjs', 'assets/scorecard-template.md'],
    triggerExamples: [
      'Score this repo on how easy it is for coding agents to work in',
      'Create an AGENTS.md and setup script for this project',
      'Identify missing guardrails that slow down AI contributors',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['agent-readiness', 'repo-hygiene', 'agents-md', 'developer-experience', 'automation', 'scorecard'],
    skillMdPreview: `---
name: agent-readiness-score
description: Score a repository on how safely and efficiently coding agents can set up, navigate, modify, and verify it, then recommend and implement high-impact improvements. Use when preparing a repo for agent workflows or diagnosing slow agent iteration.
---

# Agent Readiness Score

## When to Activate

- Preparing a repository for coding agents or a team of AI contributors.
- Agent sessions repeatedly fail to install dependencies, run tests, or find conventions.
- Creating or improving AGENTS.md, setup scripts, and verification commands.

## Scoring Dimensions

1. Setup: dependencies install from a clean checkout with one documented command.
2. Feedback: fast unit tests, typecheck, lint, and build commands with deterministic output.
3. Instructions: a concise AGENTS.md or equivalent covering architecture, commands, and guardrails.
4. Discoverability: predictable folder structure, navigation docs, and clear entry points.
5. Safety: secrets excluded, destructive commands documented, and CI checks enforced.
6. Task automation: scripts for common tasks such as migrations, codegen, and local services.

## Step-by-Step Procedure

1. Run scripts/scan-repo.mjs to inventory manifests, scripts, CI workflows, and documentation.
2. Verify the critical path: install dependencies, run the fastest tests, run typecheck and lint, and attempt a build.
3. Score each dimension from 0 to 3 using the rubric in references/readiness-rubric.md and cite evidence.
4. Rank gaps by impact on agent iteration speed and reliability.
5. Implement the top fixes when asked, starting with AGENTS.md and missing scripts.
6. Produce the scorecard from assets/scorecard-template.md with before and after scores.

## Guardrails

- Do not install new heavy tooling without checking existing project choices.
- Never commit secrets or weaken security settings to make commands pass.
`,
  },
  {
    id: 'skill-adr-system-design',
    slug: 'adr-system-design',
    name: 'ADR & System Design',
    tagline: 'Record architectural decisions with explicit context, alternatives, tradeoffs, and consequences.',
    description:
      'Guides agents through lightweight system design and Architecture Decision Records. It structures problem framing, constraints, options considered, tradeoff analysis, decision criteria, and follow-up actions, and keeps diagrams and decision logs consistent with the codebase so future contributors understand not just what was chosen but why.',
    category: 'architecture-docs',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    popularityLabel: '4.9k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'antigravity'],
    requiredTools: ['file-read-edit', 'code-search', 'web-search-fetch', 'git-vcs'],
    bundledAssets: ['SKILL.md', 'references/adr-template.md', 'references/tradeoff-analysis.md', 'assets/diagram-guide.md'],
    triggerExamples: [
      'Write an ADR for moving our queue from SQS to Kafka',
      'Compare event-driven and request-response designs for notifications',
      'Document the tradeoffs of this caching layer before we build it',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['adr', 'system-design', 'architecture', 'tradeoffs', 'documentation', 'decision-records'],
    skillMdPreview: `---
name: adr-system-design
description: Draft Architecture Decision Records and lightweight system designs that capture context, constraints, alternatives, tradeoffs, consequences, and follow-ups. Use when proposing, comparing, or documenting significant technical decisions.
---

# ADR & System Design

## When to Activate

- A decision affects system boundaries, data ownership, infrastructure, or long-term maintenance.
- The team needs options compared before committing to an implementation.
- An existing decision lacks a written rationale and keeps being revisited.

## Design Method

1. State the problem, forces, and explicit constraints, including scale and team context.
2. Separate requirements from preferences and note assumptions that need validation.
3. Describe at least two viable options, including the simplest option and the status quo.
4. Compare options on concrete criteria: complexity, operability, cost, migration risk, performance, and reversibility.
5. Choose a recommendation, state its consequences, and list follow-up work and revisit triggers.

## Step-by-Step Procedure

1. Gather evidence from the codebase, configuration, metrics, and relevant docs.
2. Check existing ADRs and conventions in docs/adr or equivalent.
3. Draft the ADR using references/adr-template.md. Keep it concise and specific.
4. Include a simple diagram when flows or boundaries are clearer visually; follow assets/diagram-guide.md.
5. Mark the status as proposed, accepted, superseded, or deprecated.
6. Review the draft for unstated assumptions, missing alternatives, and vague success criteria.

## Guardrails

- Do not present a single option as foregone; document genuine alternatives.
- Do not invent benchmarks or adoption numbers. Label estimates as estimates.
- Keep decisions focused on one decision; split unrelated choices into separate records.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // Backend & Data
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-postgres-query-optimizer',
    slug: 'postgres-query-optimizer',
    name: 'Postgres Query Optimizer',
    tagline: 'Read EXPLAIN plans, fix slow SQL, and design indexes that match real query patterns.',
    description:
      'Teaches an agent to diagnose Postgres performance using EXPLAIN (ANALYZE, BUFFERS), pg_stat_statements, and schema inspection. It distinguishes sequential scans caused by missing or unusable indexes from bad row estimates, N+1 access patterns, lock contention, and inefficient joins, then validates each change with before-and-after measurements.',
    category: 'backend-data',
    author: 'Supabase Community',
    sourceRepo: 'supabase-community/agent-skills',
    sourceUrl: 'https://github.com/supabase-community/agent-skills',
    registryName: 'Supabase Agent Skills',
    verified: true,
    popularityLabel: '12k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/explain-plan-analysis.md', 'references/index-strategy.md', 'scripts/check-slow-queries.sql', 'scripts/benchmark.sql'],
    triggerExamples: [
      'Why is this Postgres query slow? Read the EXPLAIN ANALYZE output',
      'Add the right indexes for our orders dashboard queries',
      'Rewrite this N+1 query pattern into a single SQL query',
    ],
    installRepoSlug: 'supabase-community/agent-skills',
    tags: ['postgres', 'sql', 'query-optimization', 'indexes', 'explain-analyze', 'database-performance'],
    skillMdPreview: `---
name: postgres-query-optimizer
description: Diagnose and fix slow PostgreSQL queries using EXPLAIN ANALYZE, schema and index inspection, query rewrites, and measured verification. Use when a query is slow, an endpoint times out, or indexes need review.
---

# Postgres Query Optimizer

## When to Activate

- A query or endpoint is slow and the SQL is known.
- Planning indexes for new access patterns or auditing unused and duplicate indexes.
- Reducing N+1 queries or excessive round trips from application code.

## Diagnostic Rules

1. Always read the actual plan with EXPLAIN (ANALYZE, BUFFERS, VERBOSE) and compare estimated versus actual rows.
2. Look for sequential scans on large tables, nested loops with high loop counts, external merge sorts, and repeated buffer reads.
3. Check whether predicates are sargable. Functions, casts, and type mismatches on indexed columns can prevent index use.
4. Design composite indexes for equality columns first, then range or sort columns; consider partial and covering indexes deliberately.
5. Avoid adding indexes reflexively: each index costs write throughput and storage.

## Step-by-Step Procedure

1. Reproduce and capture the baseline query, parameters, plan, and timing. Never run performance tests against production without approval.
2. Inspect table definitions, existing indexes, and row estimates in the schema.
3. Identify the primary bottleneck from the plan: scan volume, join strategy, sort spill, or repeated calls.
4. Propose the smallest change: a query rewrite, a targeted index, or a schema adjustment.
5. Apply it in a safe environment, then rerun the same benchmark with scripts/benchmark.sql and compare plans.
6. Check for regressions on other queries that use the same table and report the measured before-and-after result.

## Guardrails

- Do not run destructive statements or rewrites against production data without explicit confirmation.
- Use CONCURRENTLY for index creation on live tables when appropriate and note transaction limitations.
- Report measurements rather than claiming speedups without evidence.
`,
  },
  {
    id: 'skill-prisma-drizzle-migrations',
    slug: 'prisma-drizzle-migrations',
    name: 'Prisma & Drizzle Migrations',
    tagline: 'Plan schema changes and zero-downtime migrations without breaking running applications.',
    description:
      'Guides agents through reviewing Prisma and Drizzle schemas, generating migrations, and planning safe rollouts for live systems. It covers expand-and-contract patterns, backfills, lock avoidance, generated column and index timing, data integrity constraints, and rollback plans, and checks that application code and database changes deploy in a compatible order.',
    category: 'backend-data',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '8.6k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search', 'git-vcs'],
    bundledAssets: ['SKILL.md', 'references/zero-downtime-migrations.md', 'references/schema-review-checklist.md', 'templates/migration-plan.md', 'scripts/diff-schema.sh'],
    triggerExamples: [
      'Create a safe migration to add a nullable column and backfill it',
      'Review this Prisma schema before we deploy',
      'Plan a zero-downtime rename of the users.email column',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['prisma', 'drizzle', 'migrations', 'schema-design', 'zero-downtime', 'orm', 'database'],
    skillMdPreview: `---
name: prisma-drizzle-migrations
description: Review Prisma and Drizzle schemas and plan safe, reversible database migrations using expand-and-contract patterns, bounded backfills, and lock-aware DDL. Use when changing database schemas or debugging migration issues.
---

# Prisma & Drizzle Migrations

## When to Activate

- Adding, renaming, or removing tables, columns, indexes, or constraints.
- Backfilling data or changing column types on a live database.
- Reviewing generated migration SQL before deployment.

## Safety Principles

1. Expand first: add new nullable or defaulted structures, deploy compatible code, backfill in batches, then contract.
2. Never rewrite a generated migration blindly; read the SQL and confirm it matches intent.
3. Avoid long-held locks from adding constraints, indexes, or type changes on large tables. Use concurrent index creation and validated constraints where supported.
4. Batch backfills with bounded sizes and pauses, make them idempotent and resumable, and log progress.
5. Keep old and new columns in sync during dual-write windows, and remove dual writes only after readers migrate.
6. Every migration plan needs a rollback or forward-fix strategy and a verification query.

## Step-by-Step Procedure

1. Identify the ORM and existing migration conventions in the repository.
2. Read the current schema and the relevant application queries and types.
3. Draft the target schema and run scripts/diff-schema.sh or the ORM migration generator in dry-run mode.
4. Inspect the generated SQL for destructive operations, table rewrites, and blocking locks.
5. Write the phased rollout plan using templates/migration-plan.md, including backfill and verification steps.
6. Apply the migration locally, run type checks and tests, and update seed and factory code.

## Guardrails

- Never drop columns or tables in the same release that removes the last code reader.
- Do not fabricate production row counts when assessing lock risk; mark unknowns for verification.
`,
  },
  {
    id: 'skill-graphql-rest-api-hardening',
    slug: 'graphql-rest-api-hardening',
    name: 'GraphQL & REST API Hardening',
    tagline: 'Lock down APIs against injection, IDOR, mass assignment, abuse, and costly queries.',
    description:
      'A security-focused review skill for REST and GraphQL services. It checks authentication and object-level authorization on every resolver or route, input validation and schema allowlists, query depth and complexity limits, pagination bounds, rate limiting, secure error handling, and protection against over-fetching and broken object property access.',
    category: 'backend-data',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: false,
    popularityLabel: '3.4k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/owasp-api-top-10.md', 'references/graphql-depth-limits.md', 'scripts/scan-routes.mjs'],
    triggerExamples: [
      'Harden our REST endpoints against mass assignment and IDOR',
      'Add query depth limits and cost analysis to this GraphQL schema',
      'Review API input validation and error responses',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['api-security', 'graphql', 'rest', 'owasp', 'authorization', 'validation', 'rate-limiting'],
    skillMdPreview: `---
name: graphql-rest-api-hardening
description: Review and harden REST and GraphQL APIs against broken authorization, mass assignment, injection, abuse, and information leakage while preserving intended behavior. Use when auditing or improving backend API security.
---

# GraphQL & REST API Hardening

## When to Activate

- Auditing API handlers or resolvers for security issues.
- Adding or changing endpoints, input schemas, or authorization rules.
- Preparing an API for external consumers or a security review.

## Hardening Checklist

1. Authentication: every non-public route rejects anonymous requests consistently.
2. Object-level authorization: lookups scope by the authenticated subject or tenant, not only by record ID.
3. Input handling: validate and coerce inputs with explicit schemas; allowlist fields for mass assignment.
4. Injection: use parameterized queries and avoid passing user strings to dynamic execution.
5. GraphQL limits: enforce query depth, complexity cost, alias and batch limits, and disable introspection in production when appropriate.
6. Abuse controls: bound pagination sizes and time windows, enforce rate limits, and set request body limits.
7. Output hygiene: return stable error codes and messages without stack traces, secrets, or internal identifiers.
8. Transport and headers: enforce HTTPS, appropriate CORS, and security headers.

## Step-by-Step Procedure

1. Inventory routes, resolvers, and middleware. scripts/scan-routes.mjs can flag candidates on many frameworks.
2. For each in-scope endpoint, trace input from request to validation, authorization, data access, and response serialization.
3. Look specifically for missing ownership checks, over-broad update payloads, unbounded list queries, and verbose errors.
4. Implement fixes with tests that attempt the unauthorized or invalid access and expect rejection.
5. Verify existing behavior remains intact and summarize each finding with severity and location.

## Guardrails

- Do not weaken authentication for test convenience.
- Treat security-sensitive changes with explicit notes on behavioral impact.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // DevOps & Cloud
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-github-actions-ci-doctor',
    slug: 'github-actions-ci-doctor',
    name: 'GitHub Actions CI Doctor',
    tagline: 'Diagnose failing pipelines, speed up workflows, and tighten CI security.',
    description:
      'Helps agents interpret GitHub Actions failures from logs, reproduce jobs locally where possible, and repair workflow YAML. It covers caching, matrix strategies, job dependencies, permissions and pinned actions, artifact passing, flaky test triage, and branch protection compatibility so pipelines become faster and more trustworthy.',
    category: 'devops-cloud',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '15k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'git-vcs'],
    bundledAssets: ['SKILL.md', 'references/workflow-hardening.md', 'references/caching-and-matrix.md', 'scripts/parse-failure-logs.sh', 'templates/ci.yml'],
    triggerExamples: [
      'Why did the CI workflow fail on the pnpm cache step?',
      'Speed up this GitHub Actions workflow with a matrix and caching',
      'Review our release workflow for security and least privilege',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['github-actions', 'ci-cd', 'devops', 'yaml', 'caching', 'security', 'workflow'],
    skillMdPreview: `---
name: github-actions-ci-doctor
description: Diagnose GitHub Actions failures, repair workflow YAML, improve caching and matrix builds, and harden permissions and supply-chain settings. Use when CI is red, slow, or under review.
---

# GitHub Actions CI Doctor

## When to Activate

- A workflow fails and the log signal is unclear.
- CI duration is slowing delivery or jobs repeat work unnecessarily.
- Auditing workflow permissions, triggers, and third-party action usage.

## Diagnostic Method

1. Read the failing job log from the first real error, not the last line. Distinguish setup failures, dependency failures, test failures, and infrastructure flakes.
2. Reproduce the failing command locally with the same runtime versions and environment variables where possible.
3. Check workflow triggers, job dependencies, matrix values, cache keys, and working directories.
4. Look for permission problems: missing contents, pull-requests, or id-token permissions, and secrets unavailable to forked pull requests.
5. Verify supply-chain hygiene: explicit least-privilege permissions, pinned third-party actions, and no untrusted input interpolated into run scripts.

## Step-by-Step Procedure

1. Locate the workflow file and the failing job. Run scripts/parse-failure-logs.sh on the log to extract errors and key context.
2. Reproduce locally or in a focused branch, matching Node or runtime versions with the setup step.
3. Fix the root cause. Keep changes minimal and preserve existing job names required by branch protection.
4. Add or repair caching keyed on lockfiles, and split independent test shards into a matrix only when it reduces wall-clock time.
5. Validate YAML syntax and applicable actionlint or project checks. Re-run the workflow and compare results.
6. Summarize root cause, changes, and any follow-up monitoring.

## Guardrails

- Never echo secrets or enable pull_request_target with untrusted checkout code.
- Do not disable failing tests or make jobs continue-on-error to mask real regressions.
`,
  },
  {
    id: 'skill-docker-container-hardening',
    slug: 'docker-container-hardening',
    name: 'Docker Container Hardening',
    tagline: 'Produce small, reproducible, least-privilege container images ready for production.',
    description:
      'Guides agents through writing and auditing Dockerfiles and Compose files for production. It covers multi-stage builds, deterministic dependency installation, non-root users, minimal base images, secret handling through build mounts, health checks, signal handling, read-only filesystems, and image size and vulnerability inspection.',
    category: 'devops-cloud',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '10k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/dockerfile-checklist.md', 'references/compose-production.md', 'templates/Dockerfile.multi-stage', 'scripts/image-size-audit.sh'],
    triggerExamples: [
      'Shrink this Node Docker image and run it as non-root',
      'Write a production multi-stage Dockerfile for our Next.js app',
      'Review docker-compose for missing healthchecks and secrets',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['docker', 'containers', 'dockerfile', 'compose', 'security', 'multi-stage', 'devops'],
    skillMdPreview: `---
name: docker-container-hardening
description: Write and audit production Dockerfiles and Compose files for smaller images, reproducible builds, non-root execution, proper signal handling, and secret hygiene. Use when containerizing an app or reviewing container configuration.
---

# Docker Container Hardening

## When to Activate

- Creating or refactoring a Dockerfile for a service.
- Images are large, slow to build, or run as root.
- Reviewing Compose or container runtime settings for production readiness.

## Production Checklist

1. Use multi-stage builds so compilers and dev dependencies never reach the final image.
2. Pin a specific base image tag and prefer slim or distroless variants appropriate for the runtime.
3. Install dependencies from lockfiles with reproducible commands and cache-friendly layer order.
4. Create and switch to a non-root user with a fixed UID. Set an explicit WORKDIR and file ownership.
5. Use exec-form ENTRYPOINT or CMD so the process receives signals directly.
6. Never bake secrets into layers or ARG values. Use build secrets or runtime environment injection.
7. Add a HEALTHCHECK or platform-level probe appropriate to the service.
8. Add a .dockerignore excluding VCS data, dependencies, local environments, and build artifacts.

## Step-by-Step Procedure

1. Inspect the application runtime, package manager, build output, and start command.
2. Draft or update the Dockerfile using templates/Dockerfile.multi-stage.
3. Build the image and confirm the app starts and responds on the expected port.
4. Compare image size before and after, and inspect layers for accidental files using scripts/image-size-audit.sh.
5. Review Compose files for restart policies, health checks, resource limits, named volumes, and secret references.
6. Report findings and remaining risks such as base image patch cadence.

## Guardrails

- Do not disable TLS verification, run privileged containers, or mount the Docker socket without a clear reason.
- Do not copy the entire build context before dependency installation; it breaks caching.
`,
  },
  {
    id: 'skill-preview-deploy-diagnostics',
    slug: 'preview-deploy-diagnostics',
    name: 'Preview Deploy Diagnostics',
    tagline: 'Triage failing preview deployments: build errors, env vars, routing, and runtime logs.',
    description:
      'A focused troubleshooting skill for preview and staging deployments on platforms such as Vercel. The agent correlates failed builds with local reproduction, checks environment variable scoping across preview and production, inspects runtime function logs and edge routing, verifies framework presets and build commands, and validates fixes with a fresh preview build.',
    category: 'devops-cloud',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Vercel Agent Skills',
    verified: true,
    popularityLabel: '11k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'github-copilot'],
    requiredTools: ['bash-shell', 'web-search-fetch', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/deploy-failure-triage.md', 'references/env-and-build-settings.md', 'scripts/check-build-logs.sh'],
    triggerExamples: [
      'Our preview deploy failed during build — find the cause',
      'Check why environment variables are missing in preview deployments',
      'Diagnose a 500 error that only happens on preview branches',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['vercel', 'deployment', 'preview-environments', 'environment-variables', 'troubleshooting', 'ci-cd'],
    skillMdPreview: `---
name: preview-deploy-diagnostics
description: Triage failed or misbehaving preview deployments by analyzing build logs, environment variable scoping, framework settings, routing, and runtime errors, then verify the fix. Use when preview builds fail or behave differently from production.
---

# Preview Deploy Diagnostics

## When to Activate

- A preview deployment fails during install, build, or deploy.
- A preview URL returns 404, 500, or behaves differently from production.
- Environment variables or framework settings seem missing in preview environments.

## Triage Matrix

1. Install failures: lockfile mismatch, package manager version, private registry auth, or platform binary differences.
2. Build failures: type errors, missing environment variables at build time, memory limits, or wrong output directory.
3. Runtime failures: variables scoped only to production, wrong branch aliasing, serverless timeout, or cold-start dependency loading.
4. Routing failures: rewrites, redirects, base paths, middleware matchers, or custom domains.

## Step-by-Step Procedure

1. Collect the deployment identifier, commit SHA, and failing phase from the build logs or platform output. Use scripts/check-build-logs.sh to extract errors.
2. Reproduce the build locally with the same package manager and Node version, then compare environment variables between local, preview, and production scopes.
3. Inspect framework configuration, build command, output directory, and install command against the project files.
4. For runtime issues, capture the response status, headers, and function logs around the failing request. Check whether the error occurs on server or client only.
5. Apply the smallest fix, push a new commit, and confirm the new preview reaches a ready state.
6. Record root cause, affected scope, and any settings that should be codified in the repository.

## Guardrails

- Never paste secret values into logs, issues, or responses. Refer to variable names only.
- Do not promote to production or change project-level settings without explicit permission.
- Distinguish platform configuration drift from application bugs before editing code.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // Documents & Media
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-document-skills-pdf-docx',
    slug: 'document-skills-pdf-docx',
    name: 'Document Skills: PDF & DOCX',
    tagline: 'Extract, fill, redline, and generate PDF and Word documents with reliable scripts.',
    description:
      'Equips agents to work with real PDF and DOCX files using bundled Python utilities and document libraries. It covers text and table extraction, form filling, redlining and tracked changes, merging and splitting, metadata scrubbing, OCR fallback for scanned pages, and verifying output files by reopening and rendering them.',
    category: 'documents-media',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    popularityLabel: '25k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search'],
    bundledAssets: ['SKILL.md', 'scripts/fill_pdf_form.py', 'scripts/extract_tables.py', 'references/pdf-redlining.md', 'references/docx-track-changes.md'],
    triggerExamples: [
      'Extract all tables from this PDF into CSV',
      'Fill this PDF form from the values in data.json',
      'Create a redlined DOCX from these contract comments',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['pdf', 'docx', 'documents', 'forms', 'redlining', 'tables', 'python'],
    skillMdPreview: `---
name: document-skills-pdf-docx
description: Read, extract, edit, fill, and generate PDF and DOCX files with bundled scripts and document libraries, then verify rendered output. Use when working with contracts, forms, reports, or Word documents.
---

# Document Skills: PDF & DOCX

## When to Activate

- Extracting text, tables, or metadata from PDFs or Word files.
- Filling PDF forms or preparing documents for signature.
- Producing or revising DOCX files with tracked changes or comments.

## Working Rules

1. Preserve the original file. Write edits to a new output path with a clear suffix.
2. Never fabricate document content. If a field or section is missing, list it as missing.
3. Prefer bundled scripts for repetitive operations and inspect their output before trusting it.
4. For scanned PDFs without a text layer, use OCR and clearly flag confidence issues.
5. After generating a file, reopen it, check page count and key fields, and render pages to images when layout matters.

## Step-by-Step Procedure

1. Inspect the input file type, page count, and whether a text layer or form fields exist.
2. Choose the workflow: extraction, form filling, redlining, or document generation.
3. Run the corresponding script, for example scripts/extract_tables.py or scripts/fill_pdf_form.py, with explicit input and output paths.
4. Validate the result programmatically: required fields present, table row counts match expectations, and no placeholder text remains.
5. For layout-sensitive edits, render the output and inspect sample pages before delivery.
6. Summarize what changed, what was left untouched, and any content that could not be determined.

## Guardrails

- Do not sign documents on behalf of a user or alter legal meaning without explicit instructions.
- Remove draft watermarks or metadata only when asked.
- Keep filenames and directory structure stable unless the user requests otherwise.
`,
  },
  {
    id: 'skill-spreadsheet-xlsx-modeling',
    slug: 'spreadsheet-xlsx-modeling',
    name: 'Spreadsheet XLSX Modeling',
    tagline: 'Build and audit Excel workbooks with clean formulas, validation, and recalculated output.',
    description:
      'Teaches agents to create, edit, and audit XLSX workbooks using spreadsheet libraries and formula recalculation. It emphasizes separating inputs from calculations, avoiding hardcoded values inside formulas, auditing for errors and broken references, designing readable tables, and verifying that recalculated values match expectations before delivery.',
    category: 'documents-media',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    popularityLabel: '20k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'cline', 'antigravity'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search'],
    bundledAssets: ['SKILL.md', 'scripts/recalc.py', 'references/formula-auditing.md', 'references/model-formatting.md', 'templates/model-layout.md'],
    triggerExamples: [
      'Build a 3-statement budget model in this XLSX template',
      'Audit this spreadsheet for broken formulas and hardcoded cells',
      'Clean this messy sales export and add a summary sheet',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['xlsx', 'excel', 'spreadsheets', 'financial-modeling', 'formulas', 'data-cleaning', 'python'],
    skillMdPreview: `---
name: spreadsheet-xlsx-modeling
description: Create, edit, and audit XLSX workbooks with reliable formulas, clean input and calculation separation, recalculated values, and readable formatting. Use when building financial models, cleaning tabular data, or fixing spreadsheet errors.
---

# Spreadsheet XLSX Modeling

## When to Activate

- Creating a new workbook, model, tracker, or summary dashboard.
- Auditing an existing workbook for errors, hardcoded values, or inconsistent formulas.
- Cleaning exported tabular data and producing formulas or summaries.

## Modeling Standards

1. Separate assumptions and raw inputs from calculations and outputs. Use distinct sections or sheets.
2. Reference inputs from formulas instead of embedding magic numbers.
3. Keep one consistent formula pattern per column and fill it down uniformly.
4. Use tables or named ranges for readability and safe expansion.
5. Add validation for inputs, freeze header rows, set sensible number formats, and size columns deliberately.
6. Handle blanks and errors explicitly with IFERROR or guards where appropriate, without hiding real problems.
7. Flag anything that requires external data or judgment as an open item rather than inventing values.

## Step-by-Step Procedure

1. Inspect the existing workbook structure, formulas, named ranges, and data quality.
2. Plan the sheet layout and formula map before writing cells.
3. Implement the workbook using the project spreadsheet library, preserving existing styles where required.
4. Run scripts/recalc.py or the available calculation engine to refresh cached values and capture formula errors.
5. Audit for #REF!, #DIV/0!, #VALUE!, inconsistent formulas within a range, and hardcoded overrides in calculation cells.
6. Present key outputs and clearly list assumptions, inputs changed, and any remaining caveats.

## Guardrails

- Do not overwrite the user's original workbook without explicit confirmation; write a new file by default.
- Do not round or alter source data silently. Keep raw data intact on its own sheet.
- Clearly label projections and estimates as assumptions.
`,
  },
  {
    id: 'skill-mermaid-architecture-diagrams',
    slug: 'mermaid-architecture-diagrams',
    name: 'Mermaid Architecture Diagrams',
    tagline: 'Turn codebases and flows into accurate, readable Mermaid diagrams that render cleanly.',
    description:
      'Helps agents derive Mermaid diagrams from actual source code and documentation: system context, component architecture, sequence diagrams, entity relationships, and state machines. It emphasizes accurate labels, sensible grouping, syntax that renders across GitHub and common viewers, and validating diagrams by rendering them before delivery.',
    category: 'documents-media',
    author: 'GitHub',
    sourceRepo: 'github/awesome-copilot',
    sourceUrl: 'https://github.com/github/awesome-copilot',
    registryName: 'Awesome Copilot',
    verified: true,
    popularityLabel: '7.9k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'github-copilot', 'windsurf', 'antigravity'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell'],
    bundledAssets: ['SKILL.md', 'references/mermaid-syntax-cheatsheet.md', 'references/diagram-review-checklist.md', 'templates/architecture.mmd'],
    triggerExamples: [
      'Generate a Mermaid sequence diagram for our OAuth login flow',
      'Turn this README architecture section into a clean diagram',
      'Diagram the services, queues, and databases in this repo',
    ],
    installRepoSlug: 'github/awesome-copilot',
    tags: ['mermaid', 'diagrams', 'architecture', 'documentation', 'sequence-diagrams', 'erd', 'visualization'],
    skillMdPreview: `---
name: mermaid-architecture-diagrams
description: Generate and validate Mermaid diagrams that accurately represent codebases, request flows, data models, and state machines using clean, widely supported syntax. Use when documenting architecture or visualizing a process.
---

# Mermaid Architecture Diagrams

## When to Activate

- Adding architecture, sequence, ER, flow, or state diagrams to docs.
- A written explanation is hard to follow without a visual.
- Updating an existing Mermaid diagram that no longer matches the code.

## Diagram Selection

- Flowchart for components, pipelines, and decision logic.
- Sequence diagram for multi-actor request or event flows ordered in time.
- ER diagram for schema relationships and cardinality.
- State diagram for lifecycle and transition rules.
- C4-style flowchart with subgraphs for system context when useful.

## Step-by-Step Procedure

1. Gather facts from source code, configuration, routes, schemas, and docs. List nodes and edges with evidence.
2. Choose the diagram type that best matches the question the reader will ask.
3. Draft the diagram from templates/architecture.mmd or the appropriate reference in references/mermaid-syntax-cheatsheet.md.
4. Use stable node identifiers, concise human-readable labels, and subgraphs only where they improve clarity.
5. Avoid syntax that varies across renderers: quote labels containing punctuation, keep edge labels short, and avoid experimental features unless requested.
6. Validate the syntax by rendering with a local Mermaid CLI if available, then inspect visual balance and fix crossing edges or oversized groups.
7. Embed the diagram in the target document and add one sentence explaining what to notice.

## Guardrails

- Include only components and connections verified in the repository or supplied materials.
- Do not let diagrams become an exhaustive call graph; show the abstraction level the reader needs.
- If a relationship is uncertain, label it as inferred or omit it and mention the gap in prose.
`,
  },

  // ───────────────────────────────────────────────────────────────────────────
  // Workflows & Meta
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'skill-skill-creator',
    slug: 'skill-creator',
    name: 'Skill Creator',
    tagline: 'Turn repeated workflows and team knowledge into focused, testable agent skills.',
    description:
      'A meta-skill for authoring high-quality agent skills. It helps extract the real decision points from a workflow, write a triggering description that fires at the right moment, keep instructions concise with progressive disclosure into references and scripts, add guardrails and verification steps, and validate the finished skill with realistic prompts.',
    category: 'workflows-meta',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    featured: true,
    popularityLabel: '40k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['file-read-edit', 'bash-shell', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/skill-anatomy.md', 'references/description-writing.md', 'scripts/validate_skill.py', 'templates/SKILL.md'],
    triggerExamples: [
      'Turn our deployment runbook into a reusable agent skill',
      'Review my SKILL.md for vague triggers and missing guardrails',
      'Create a skill with references and helper scripts for invoice reconciliation',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['skill-authoring', 'meta', 'prompt-engineering', 'documentation', 'workflows', 'agent-skills'],
    skillMdPreview: `---
name: skill-creator
description: Create, review, and improve agent skills with sharp trigger descriptions, concise procedures, progressive-disclosure references, deterministic scripts, and guardrails. Use when turning a workflow into a skill or refining an existing SKILL.md.
---

# Skill Creator

## When to Activate

- A repeated workflow, checklist, or team convention should become a skill.
- An existing skill triggers at the wrong time, is too vague, or is bloated.
- Structuring a skill with references, scripts, and templates.

## Skill Design Principles

1. A skill solves one coherent class of task. If the description needs several unrelated "or" clauses, split it.
2. The description states both capability and activation conditions in third person, covering the words users actually use.
3. SKILL.md holds the workflow and decision rules. Detailed references, large examples, and deterministic helpers live in separate files loaded only when needed.
4. Procedures are ordered and concrete. Each step says what to inspect or produce.
5. Guardrails name the failure modes specific to this workflow, including what not to modify or fabricate.
6. Verification closes the loop: how the agent knows the work is actually correct.

## Step-by-Step Procedure

1. Gather source material: real examples, transcripts, runbooks, complaints, and edge cases from the target workflow.
2. Define scope, trigger phrases, required tools, expected inputs, and concrete outputs.
3. Draft the YAML frontmatter with a concise description that includes use cases and boundaries.
4. Write a short body: when to activate, core principles, numbered procedure, guardrails, and output format.
5. Move verbose details into references/ or templates/ and reusable operations into scripts/ with clear input validation.
6. Validate structure with scripts/validate_skill.py, then test the skill mentally or in practice against three realistic prompts: one in scope, one borderline, and one out of scope.
7. Refine wording based on where a fresh agent would hesitate or misread the instructions.

## Guardrails

- Do not include secrets, personal data, or organization-specific credentials in a skill.
- Do not copy long documentation verbatim; summarize the decisions and link or reference authoritative sources.
- Keep scripts deterministic and safe by default; document side effects.
`,
  },
  {
    id: 'skill-find-skills',
    slug: 'find-skills',
    name: 'Find Skills',
    tagline: 'Discover existing agent skills for a task before writing custom instructions or scripts.',
    description:
      'Teaches an agent to search installed and community skill registries for skills matching a user task, compare candidates by trigger fit, bundled assets, required tools, and maintenance signals, and either install a suitable skill or explain why building a custom one is better. It prevents reinventing workflows that already have well-tested skills.',
    category: 'workflows-meta',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Vercel Agent Skills',
    verified: true,
    popularityLabel: '33k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['code-search', 'bash-shell', 'web-search-fetch', 'file-read-edit'],
    bundledAssets: ['SKILL.md', 'scripts/npx-skills-find.sh', 'references/choosing-skills.md'],
    triggerExamples: [
      'Find a skill that helps with Playwright end-to-end tests',
      'Which installed skills should I use for a Postgres migration?',
      'Search the skills registry for PDF form filling',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['skill-discovery', 'registry', 'npx-skills', 'tooling', 'workflow', 'meta'],
    skillMdPreview: `---
name: find-skills
description: Search installed skills and community skill registries for capabilities that match a user task, evaluate fit, and recommend or install the best option. Use when a user asks whether a skill exists or before authoring custom instructions.
---

# Find Skills

## When to Activate

- The user asks for a skill, workflow, or capability that may already exist.
- You are about to write a lengthy custom procedure that a maintained skill might cover.
- The user wants to know which installed skills apply to their current task.

## Search Strategy

1. Clarify the underlying task, tools involved, and constraints instead of searching only for the user's exact words.
2. Run the registry search with synonyms and related tool names. Use npx skills find through scripts/npx-skills-find.sh when available.
3. Inspect top candidates: read their SKILL.md description, bundled assets, required tools, and update activity.
4. Compare candidates on trigger fit, compatibility with the current agent and tools, and security posture of any scripts.
5. Recommend the best match with a one-sentence reason, and mention a runner-up if tradeoffs differ.

## Step-by-Step Procedure

1. Identify the task and list two or three search queries covering synonyms and tool names.
2. Search local installed skills first, then the community registry if network access is available.
3. Shortlist up to three candidates and read their full Skill definition and any install notes.
4. Check that required tools such as browser automation or MCP access are available in this environment.
5. If a strong match exists, show the install command and what files it adds. Ask before installing or changing configuration.
6. If nothing fits, explain the gap and offer to build a custom skill instead.

## Guardrails

- Do not install third-party skills or run their scripts without user confirmation.
- Verify a skill's source and review bundled scripts before recommending it for sensitive repositories.
- Prefer maintained, specific skills over broad collections with vague triggers.
`,
  },
  {
    id: 'skill-multi-agent-worktree-orchestrator',
    slug: 'multi-agent-worktree-orchestrator',
    name: 'Multi-Agent Worktree Orchestrator',
    tagline: 'Split parallel work across git worktrees with clear ownership and clean merge-back.',
    description:
      'Coordinates multiple coding agents working simultaneously on the same repository using isolated git worktrees. The skill covers task decomposition with non-overlapping file ownership, writing self-contained agent briefs, managing branches and base commits, monitoring progress, reviewing diffs, resolving conflicts, and producing a clear integration plan or merge sequence.',
    category: 'workflows-meta',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: false,
    popularityLabel: 'Trending',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'opencode', 'windsurf', 'cline'],
    requiredTools: ['bash-shell', 'file-read-edit', 'git-vcs', 'subagents', 'code-search'],
    bundledAssets: ['SKILL.md', 'scripts/worktree-manager.sh', 'references/task-splitting.md', 'references/merge-conflict-playbook.md', 'templates/agent-brief.md'],
    triggerExamples: [
      'Split this feature into parallel worktrees and merge the cleanest result',
      'Run three coding agents in isolated branches with clear file ownership',
      'Recover from a merge conflict between parallel agent worktrees',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['multi-agent', 'git-worktree', 'orchestration', 'parallelism', 'merge-conflicts', 'coordination'],
    skillMdPreview: `---
name: multi-agent-worktree-orchestrator
description: Plan and coordinate parallel coding agents in isolated git worktrees with disjoint file ownership, shared contracts, explicit integration order, and conflict recovery. Use when splitting implementation across multiple concurrent agents or branches.
---

# Multi-Agent Worktree Orchestrator

## When to Activate

- A task divides into independent components that can progress in parallel.
- Several agents or branches will modify the repository at once.
- Parallel work needs a safe integration and review sequence.

## Coordination Principles

1. Establish a single base commit and a written interface contract before agents start.
2. Assign disjoint file ownership. Shared files such as package manifests, route tables, or generated indexes are owned by the integrator or changed by one agent only.
3. Every agent brief is self-contained: goal, owned paths, files not to touch, acceptance checks, and reporting format.
4. One worktree and branch per agent. Never let two agents edit the same working tree.
5. Integrate in dependency order, not completion order. Review each diff before merging the next.

## Step-by-Step Procedure

1. Read the task and repository. Identify shared interfaces and split into workstreams with minimal overlap.
2. Decide branching strategy: independent branches from the base for comparable solutions, or sequential stacked branches when dependencies exist.
3. Create worktrees with scripts/worktree-manager.sh or git worktree add, using clear branch names.
4. Write each agent brief from templates/agent-brief.md. Include the base commit, owned paths, contract details, and verification commands.
5. Collect each agent's summary and inspect its diff with git diff against the base. Run its acceptance checks yourself.
6. Merge or cherry-pick the approved changes in order. After each merge, run the affected checks before continuing.
7. When conflicts occur, follow references/merge-conflict-playbook.md: return to the contract, decide which side preserves it, and resolve manually rather than regenerating whole files.
8. Clean up merged worktrees and branches, then report the final state and any follow-up work.

## Guardrails

- Do not launch agents on overlapping files unless the overlap is explicitly coordinated.
- Never force-push shared branches or delete worktrees with unmerged work without confirmation.
- If an agent's changes fail review, send targeted feedback rather than rewriting its entire branch silently.
`,
  },
  {
    id: 'skill-vercel-composition-patterns',
    slug: 'vercel-composition-patterns',
    name: 'Vercel Composition Patterns',
    tagline: 'Scale React component APIs with compound components instead of boolean prop sprawl.',
    description:
      'Refactors complex React UI components away from boolean prop explosion toward clean compound components, context-backed state sharing, and explicit variants. Helps coding agents design maintainable component libraries that compose naturally across React 19 and Next.js.',
    category: 'frontend-ui',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Skills.sh',
    verified: true,
    featured: true,
    popularityLabel: 'Top 50k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/compound-components.md', 'references/react19-patterns.md'],
    triggerExamples: [
      'Refactor this modal with 12 boolean props into compound components',
      'Apply Vercel React composition patterns to our design system primitives',
      'Design a flexible slot-based API for this data table component',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['react', 'composition', 'compound-components', 'design-system', 'typescript'],
    skillMdPreview: `---
name: vercel-composition-patterns
description: React composition patterns that scale. Refactor boolean prop proliferation into compound components, explicit variants, and shared context providers.
---

# Vercel Composition Patterns

## Core Rules

1. Replace multi-mode boolean props (\`isCompact\`, \`hasHeader\`, \`showFooter\`) with explicit subcomponents (\`<Card.Header>\`, \`<Card.Footer>\`).
2. Lift shared state into a scoped React context provider so subcomponents stay decoupled from layout depth.
3. Prefer \`children\` and named slot components over rigid configuration arrays.
`,
  },
  {
    id: 'skill-vercel-react-native-skills',
    slug: 'vercel-react-native-skills',
    name: 'Vercel React Native Skills',
    tagline: 'Optimize React Native & Expo apps for 60/120fps lists, native navigation, and startup speed.',
    description:
      'Provides production React Native and Expo optimization rules covering FlashList virtualization, Reanimated UI-thread animations, native stack navigation, bundle splitting, and Hermes memory profiling.',
    category: 'frontend-ui',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Skills.sh',
    verified: true,
    popularityLabel: 'Top 20k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell'],
    bundledAssets: ['SKILL.md', 'references/list-performance.md', 'references/animations.md'],
    triggerExamples: [
      'Optimize this laggy React Native FlatList feed',
      'Move these gesture animations onto the Reanimated UI thread',
      'Audit our Expo app startup time and JS bridge traffic',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['react-native', 'expo', 'mobile', 'performance', 'reanimated'],
    skillMdPreview: `---
name: vercel-react-native-skills
description: React Native and Expo performance guidelines for list virtualization, UI-thread animations, native navigation, and bundle size optimization.
---

# Vercel React Native Skills

## Checklist

1. Replace large \`ScrollView\` / \`FlatList\` feeds with \`FlashList\` and stable \`getItemType\` / \`keyExtractor\`.
2. Keep animations and gestures on the UI thread via \`react-native-reanimated\` worklets.
3. Memoize list row components and avoid inline object/closure allocations in \`renderItem\`.
`,
  },
  {
    id: 'skill-vercel-react-view-transitions',
    slug: 'vercel-react-view-transitions',
    name: 'React View Transitions',
    tagline: 'Implement smooth shared-element and route transitions with the React View Transition API.',
    description:
      'Guides coding agents on wiring React `<ViewTransition>` boundaries, `startTransition` updates, shared element names, and reduced-motion fallbacks without layout flicker or broken scroll restoration.',
    category: 'frontend-ui',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Skills.sh',
    verified: true,
    popularityLabel: 'Popular',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'windsurf', 'github-copilot'],
    requiredTools: ['file-read-edit', 'code-search', 'browser-playwright'],
    bundledAssets: ['SKILL.md', 'references/view-transition-css.md'],
    triggerExamples: [
      'Add smooth shared-element transitions between the grid card and detail view',
      'Configure CSS view-transition-name keyframes with reduced-motion support',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['react', 'view-transitions', 'animation', 'css', 'ui'],
    skillMdPreview: `---
name: vercel-react-view-transitions
description: Implement smooth route and shared-element animations using React ViewTransition and CSS view-transition pseudo-elements with prefers-reduced-motion support.
---

# React View Transitions

1. Wrap async state/route updates in \`startTransition\` so React schedules view-transition snapshots cleanly.
2. Assign unique \`view-transition-name\` identifiers to persistent shared elements.
3. Always guard custom keyframes behind \`@media (prefers-reduced-motion: reduce)\`.
`,
  },
  {
    id: 'skill-systematic-debugging',
    slug: 'systematic-debugging',
    name: 'Systematic Debugging',
    tagline: 'Four-phase root-cause investigation protocol that eliminates guesswork and thrashing.',
    description:
      'Enforces a disciplined four-phase debugging methodology from obra/superpowers: evidence gathering and reproduction, working-vs-failing pattern analysis, minimal hypothesis testing, and failing-test-first isolated fixes.',
    category: 'testing-qa',
    author: 'Jesse Vincent (obra)',
    sourceRepo: 'obra/superpowers',
    sourceUrl: 'https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md',
    registryName: 'Skills.sh',
    verified: true,
    featured: true,
    popularityLabel: 'Top 100k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'git-vcs'],
    bundledAssets: ['SKILL.md', 'references/root-cause-tracing.md'],
    triggerExamples: [
      'Debug this flaky CI failure without guessing at symptoms',
      'Trace the root cause of this race condition before patching',
      'Run systematic debugging on the failing auth callback flow',
    ],
    installRepoSlug: 'obra/superpowers',
    tags: ['debugging', 'root-cause', 'superpowers', 'qa', 'diagnostics'],
    skillMdPreview: `---
name: systematic-debugging
description: Four-phase root-cause debugging framework. Use when encountering any bug, test failure, or unexpected runtime behavior before proposing fixes.
---

# Systematic Debugging

## The Iron Law
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST.

## Four Phases
1. **Root Cause Investigation**: Read full stack traces, reproduce deterministically, and inspect recent git changes.
2. **Pattern Analysis**: Compare working paths against the failing execution path.
3. **Hypothesis & Testing**: Form one falsifiable hypothesis and test the smallest possible probe.
4. **Implementation**: Write a failing regression test first, then apply a single targeted fix.
`,
  },
  {
    id: 'skill-test-driven-development',
    slug: 'test-driven-development',
    name: 'Test-Driven Development',
    tagline: 'Strict Red-Green-Refactor cycle requiring a failing test before any production edit.',
    description:
      'From obra/superpowers: prevents agents from writing implementation code before tests exist. Enforces watching the new test fail for the right reason, writing minimal passing code, and refactoring with green checks.',
    category: 'testing-qa',
    author: 'Jesse Vincent (obra)',
    sourceRepo: 'obra/superpowers',
    sourceUrl: 'https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md',
    registryName: 'Skills.sh',
    verified: true,
    popularityLabel: 'Top 80k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/testing-anti-patterns.md'],
    triggerExamples: [
      'Implement this billing calculation using strict TDD',
      'Write a failing test first for the rate limiter edge case',
    ],
    installRepoSlug: 'obra/superpowers',
    tags: ['tdd', 'testing', 'superpowers', 'red-green-refactor', 'quality'],
    skillMdPreview: `---
name: test-driven-development
description: Enforce the Red-Green-Refactor TDD cycle for new features and bug fixes. Write a failing test and observe it fail before writing production code.
---

# Test-Driven Development

## Red → Green → Refactor
1. **RED**: Write one minimal failing test describing the desired behavior. Run it and confirm it fails as expected.
2. **GREEN**: Write the simplest production code needed to pass the test.
3. **REFACTOR**: Clean up duplication while keeping all tests green.
`,
  },
  {
    id: 'skill-deploy-to-vercel',
    slug: 'deploy-to-vercel',
    name: 'Deploy to Vercel',
    tagline: 'Auto-detect frameworks, validate build configuration, and ship instant preview deployments.',
    description:
      'Automates deploying web applications and serverless APIs to Vercel from coding agent sessions. Detects 40+ frameworks, verifies environment variables, runs preflight build checks, and returns live preview URLs.',
    category: 'devops-cloud',
    author: 'Vercel Labs',
    sourceRepo: 'vercel-labs/agent-skills',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    registryName: 'Skills.sh',
    verified: true,
    popularityLabel: 'Top 40k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'scripts/deploy-preview.sh'],
    triggerExamples: [
      'Deploy this Next.js branch to a Vercel preview URL',
      'Verify build settings and push a production deployment to Vercel',
    ],
    installRepoSlug: 'vercel-labs/agent-skills',
    tags: ['vercel', 'deployment', 'preview-urls', 'devops', 'hosting'],
    skillMdPreview: `---
name: deploy-to-vercel
description: Deploy applications to Vercel, validate framework build settings, and return live preview or production URLs.
---

# Deploy to Vercel

1. Inspect \`package.json\` and framework configuration (\`next.config.*\`, \`vite.config.*\`).
2. Run a local build check before triggering deployment.
3. Execute \`vercel deploy\` (or \`--prod\` when explicitly requested) and report the resulting deployment URL.
`,
  },
  {
    id: 'skill-cloudflare-workers',
    slug: 'cloudflare-workers',
    name: 'Cloudflare Workers & Edge',
    tagline: 'Build, configure, and deploy Workers, D1, R2, KV, and Durable Objects with Wrangler.',
    description:
      'Official Cloudflare agent skill collection covering Workers runtime APIs, Wrangler configuration, D1 SQLite migrations, R2 object bindings, Durable Objects state, and Workers AI integration.',
    category: 'devops-cloud',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    featured: true,
    popularityLabel: 'Top 30k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/wrangler-bindings.md', 'references/durable-objects.md'],
    triggerExamples: [
      'Scaffold a Cloudflare Worker with D1 and R2 bindings in wrangler.jsonc',
      'Add a rate-limiting Durable Object to this edge API',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'workers', 'wrangler', 'edge', 'd1', 'durable-objects'],
    skillMdPreview: `---
name: cloudflare-workers
description: Build and deploy Cloudflare Workers, Durable Objects, D1, KV, and R2 bindings using Wrangler CLI and edge runtime best practices.
---

# Cloudflare Workers & Edge

1. Use \`wrangler.jsonc\` or \`wrangler.toml\` with typed \`Env\` bindings generated via \`wrangler types\`.
2. Keep edge handlers stateless unless backed by Durable Objects or D1.
3. Verify locally with \`wrangler dev\` and \`vitest-pool-workers\` before deploying.
`,
  },
  {
    id: 'skill-supabase-postgres-best-practices',
    slug: 'supabase-postgres-best-practices',
    name: 'Supabase & Postgres Best Practices',
    tagline: 'Design Row-Level Security policies, indexes, Edge Functions, and safe schema migrations.',
    description:
      'Official Supabase agent skill encoding PostgreSQL indexing, Row-Level Security (RLS) performance patterns, connection pooling, Realtime subscriptions, and zero-downtime migration conventions.',
    category: 'backend-data',
    author: 'Supabase',
    sourceRepo: 'supabase/agent-skills',
    sourceUrl: 'https://github.com/supabase/agent-skills',
    registryName: 'Official Repo',
    verified: true,
    featured: true,
    popularityLabel: 'Top 45k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'mcp-client'],
    bundledAssets: ['SKILL.md', 'references/rls-policies.md', 'references/indexing-rules.md'],
    triggerExamples: [
      'Audit our Supabase RLS policies for auth.uid() index performance',
      'Write a zero-lock Postgres migration for this multi-tenant table',
    ],
    installRepoSlug: 'supabase/agent-skills',
    tags: ['supabase', 'postgres', 'rls', 'migrations', 'sql', 'backend'],
    skillMdPreview: `---
name: supabase-postgres-best-practices
description: PostgreSQL and Supabase architecture guidelines for RLS policies, indexing, connection pooling, and safe schema migrations.
---

# Supabase & Postgres Best Practices

1. Wrap \`auth.uid()\` inside \`(select auth.uid())\` in RLS policies so Postgres caches the initPlan per statement.
2. Add explicit indexes on all foreign keys and RLS filter columns.
3. Always test migrations against a local Supabase branch before pushing.
`,
  },
  {
    id: 'skill-pptx',
    slug: 'pptx',
    name: 'Presentation Deck Builder (PPTX)',
    tagline: 'Create, edit, and visually verify slide decks with consistent layouts and speaker notes.',
    description:
      'Official Anthropic document skill for generating and modifying PowerPoint (.pptx) presentations programmatically via python-pptx and LibreOffice slide rendering, enforcing clean grid alignment and visual QA.',
    category: 'documents-media',
    author: 'Anthropic',
    sourceRepo: 'anthropics/skills',
    sourceUrl: 'https://github.com/anthropics/skills',
    registryName: 'Anthropic Skills',
    verified: true,
    popularityLabel: 'Top 60k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit'],
    bundledAssets: ['SKILL.md', 'scripts/render-slides.py', 'references/layout-grids.md'],
    triggerExamples: [
      'Build a 10-slide architecture review deck as a .pptx file',
      'Update the Q4 metrics slides in deck.pptx and verify no text overflows',
    ],
    installRepoSlug: 'anthropics/skills',
    tags: ['pptx', 'presentations', 'slides', 'documents', 'office'],
    skillMdPreview: `---
name: pptx
description: Create, edit, and visually verify PowerPoint (.pptx) presentations with clean typography, charts, and speaker notes.
---

# Presentation Deck Builder (PPTX)

1. Plan slide hierarchy and visual variety before writing \`python-pptx\` code.
2. Maintain generous margins, readable font sizes (>= 14pt body), and high contrast.
3. Render slides to PNG via LibreOffice + \`pdftoppm\` and inspect every slide for overlaps.
`,
  },
  {
    id: 'skill-remotion-best-practices',
    slug: 'remotion-best-practices',
    name: 'Remotion Programmatic Video',
    tagline: 'Author deterministic React-based animations, product demos, and MP4 renders in Remotion.',
    description:
      'Official Remotion skill teaching coding agents frame-accurate spring/interpolate choreography, Composition sizing, Audio/Video asset loading, and headless Chromium rendering without frame drops.',
    category: 'documents-media',
    author: 'Remotion',
    sourceRepo: 'remotion-dev/skills',
    sourceUrl: 'https://github.com/remotion-dev/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Top 25k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'windsurf', 'github-copilot'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'references/animations.md', 'references/rendering.md'],
    triggerExamples: [
      'Create a 15-second launch video composition in Remotion',
      'Fix flickering CSS transitions in my Remotion render by using useCurrentFrame()',
    ],
    installRepoSlug: 'remotion-dev/skills',
    tags: ['remotion', 'video', 'react', 'animation', 'mp4', 'media'],
    skillMdPreview: `---
name: remotion-best-practices
description: Build deterministic programmatic videos in React with Remotion using useCurrentFrame(), spring(), interpolate(), and staticFile().
---

# Remotion Programmatic Video

1. Drive ALL motion from \`useCurrentFrame()\` and \`fps\`—never CSS transitions or \`requestAnimationFrame\`.
2. Use \`staticFile()\` for local assets and \`<Sequence>\` for clean timeline composition.
3. Preview frames via \`npx remotion still\` before running full MP4 renders.
`,
  },
  {
    id: 'skill-brainstorming',
    slug: 'brainstorming',
    name: 'Socratic Design Brainstorming',
    tagline: 'Explore requirements, trade-offs, and architecture options before touching code.',
    description:
      'From obra/superpowers: structures early-stage feature exploration by asking one focused clarifying question at a time, comparing 2–3 architectural approaches, and producing an approved design spec before implementation.',
    category: 'workflows-meta',
    author: 'Jesse Vincent (obra)',
    sourceRepo: 'obra/superpowers',
    sourceUrl: 'https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md',
    registryName: 'Skills.sh',
    verified: true,
    popularityLabel: 'Top 90k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md', 'templates/design-spec.md'],
    triggerExamples: [
      'Brainstorm the architecture for real-time collaborative cursors before coding',
      'Help me scope requirements and trade-offs for this plugin system',
    ],
    installRepoSlug: 'obra/superpowers',
    tags: ['brainstorming', 'design', 'planning', 'superpowers', 'workflow'],
    skillMdPreview: `---
name: brainstorming
description: Explore requirements, constraints, and architectural trade-offs collaboratively before writing implementation code.
---

# Socratic Design Brainstorming

1. Inspect existing repository context first.
2. Ask focused clarifying questions one at a time when requirements are ambiguous.
3. Present 2–3 concrete approaches with trade-offs and a clear recommendation before coding.
`,
  },
  {
    id: 'skill-expo-app-design',
    slug: 'expo-app-design',
    name: 'Expo Router & Native Design',
    tagline: 'Structure file-based Expo Router navigation, native tabs, and EAS build pipelines.',
    description:
      'Official Expo skill covering Expo Router v4+ file-based layouts, universal deep links, native platform conventions on iOS/Android, and EAS Build/Update release workflows.',
    category: 'architecture-docs',
    author: 'Expo',
    sourceRepo: 'expo/skills',
    sourceUrl: 'https://github.com/expo/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Top 20k+ installs',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'windsurf', 'github-copilot'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/expo-router.md', 'references/eas-builds.md'],
    triggerExamples: [
      'Design an Expo Router tab + modal stack structure for this mobile app',
      'Configure EAS Build profiles and OTA updates in eas.json',
    ],
    installRepoSlug: 'expo/skills',
    tags: ['expo', 'react-native', 'expo-router', 'eas', 'mobile-architecture'],
    skillMdPreview: `---
name: expo-app-design
description: Architect Expo Router navigation, native platform UI conventions, and EAS Build/Update workflows for cross-platform mobile apps.
---

# Expo Router & Native Design

1. Structure routes cleanly under \`app/\` using typed route groups and layout files (\`_layout.tsx\`).
2. Follow iOS/Android native navigation ergonomics for tabs, sheets, and headers.
3. Validate native config plugins and \`eas.json\` profiles before triggering builds.
`,
  },
  {
    id: 'skill-supabase-core',
    slug: 'supabase',
    name: 'Supabase Core',
    tagline: 'Build with Supabase Database, Auth, Edge Functions, Realtime, Storage, and SSR.',
    description:
      'Official Supabase skill covering Database, Auth, Edge Functions, Realtime, Storage, Vectors, Cron, Queues, and client/SSR integrations (`supabase-js`, `@supabase/ssr`) across Next.js, React, SvelteKit, Astro, and Remix. Checks the live Supabase changelog to avoid outdated training-data patterns.',
    category: 'backend-data',
    author: 'Supabase',
    sourceRepo: 'supabase/agent-skills',
    sourceUrl: 'https://github.com/supabase/agent-skills/blob/main/skills/supabase/SKILL.md',
    registryName: 'Supabase Agent Skills',
    verified: true,
    featured: true,
    popularityLabel: 'Official · Skills.sh',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'web-search-fetch'],
    bundledAssets: ['SKILL.md', 'references/ssr-frameworks.md', 'references/edge-functions.md'],
    triggerExamples: [
      'Set up Supabase Auth with @supabase/ssr in this Next.js App Router project',
      'Create a Supabase Edge Function with typed database access and verify storage policies',
    ],
    installRepoSlug: 'supabase/agent-skills',
    tags: ['supabase', 'postgres', 'auth', 'edge-functions', 'realtime', 'storage', 'ssr'],
    skillMdPreview: `---
name: supabase
description: Build and debug Supabase applications across Database, Auth, Edge Functions, Realtime, Storage, Vectors, Cron, and Queues.
---

# Supabase Core Skill

1. Verify current APIs and recent changes against \`https://supabase.com/changelog.md\` before writing config or migrations.
2. Prefer \`@supabase/ssr\` cookie-based sessions for SSR frameworks (Next.js, SvelteKit, Remix, Astro).
3. Validate Row Level Security (RLS) policies, types, and Edge Function behavior before finishing.
`,
  },
  {
    id: 'skill-meta-code-proof',
    slug: 'code-proof',
    name: 'Code Proof (Lean 4)',
    tagline: 'Find bugs in real C code and formally prove their absence using Lean 4.',
    description:
      'Official Meta FAIR (`facebookresearch`) agentic skill following the open SKILL.md standard. Guides coding agents to model C routines in Lean 4, uncover subtle memory or logic bugs, and construct formal proofs that confirm the absence of target bug classes.',
    category: 'testing-qa',
    author: 'Meta FAIR',
    sourceRepo: 'facebookresearch/code-proof',
    sourceUrl: 'https://github.com/facebookresearch/code-proof',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Meta FAIR',
    compatibleAgents: ['claude-code', 'openai-codex', 'cursor', 'antigravity', 'github-copilot', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Model this C buffer parser in Lean 4 and prove it cannot overflow',
      'Use Code Proof to verify bounds safety across these integer math helpers',
    ],
    installRepoSlug: 'facebookresearch/code-proof',
    tags: ['meta', 'lean4', 'formal-verification', 'security', 'c', 'bug-finding'],
    skillMdPreview: `---
name: code-proof
description: Use Lean 4 to find bugs in real C code and formally prove their absence.
---

# Code Proof (Lean 4)

1. Identify the target C function, preconditions, and memory/safety invariants.
2. Translate the relevant semantics into a Lean 4 specification and check for counterexamples.
3. Discharge proof obligations in Lean 4 or report the concrete failing input.
`,
  },
  {
    id: 'skill-uber-go-style-guide',
    slug: 'go-uber-style-guide',
    name: 'Uber Go Style Guide',
    tagline: 'Write, refactor, and review Go code matching the Uber Go Style Guide.',
    description:
      'Community SKILL.md package encoding the official Uber Go Style Guide rules for coding agents. Enforces idiomatic error handling, concurrency safety, interface hygiene, struct layout, and performance conventions during Go code generation and review.',
    category: 'architecture-docs',
    author: 'metalagman (Uber Guide)',
    sourceRepo: 'metalagman/agent-skills',
    sourceUrl: 'https://github.com/metalagman/agent-skills',
    registryName: 'Skills.sh',
    verified: false,
    popularityLabel: 'Community · Go',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['file-read-edit', 'code-search', 'bash-shell'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Review this Go service package against the Uber Go Style Guide',
      'Refactor error wrapping and goroutine lifecycle handling to match Uber Go conventions',
    ],
    installRepoSlug: 'metalagman/agent-skills',
    tags: ['uber', 'go', 'golang', 'style-guide', 'code-review', 'concurrency'],
    skillMdPreview: `---
name: go-uber-style-guide
description: Write, refactor, and review Go code following the official Uber Go Style Guide.
---

# Uber Go Style Guide

1. Guard goroutine lifetimes, avoid leaking channels, and verify mutex ownership.
2. Handle errors once—wrap with context using \`fmt.Errorf("...: %w", err)\` or return cleanly.
3. Follow Uber conventions for zero-value usability, pointer receivers, and minimal interface surfaces.
`,
  },
  {
    id: 'skill-agentic-uber-skills',
    slug: 'agentic-uber-skills',
    name: 'Agentic Uber Workflows',
    tagline: 'Portable lifecycle routing ($ubergoal) and root-cause analysis ($uberrca).',
    description:
      'Platform-neutral SKILL.md pack inspired by Uber\'s internal engineering agent patterns. Provides structured workflow routers like `$ubergoal`, systematic root-cause analysis via `$uberrca`, and repeatable testing strategies across coding agents.',
    category: 'workflows-meta',
    author: 'rdleclerc',
    sourceRepo: 'rdleclerc/agentic-uber-skills',
    sourceUrl: 'https://github.com/rdleclerc/agentic-uber-skills',
    registryName: 'Skills.sh',
    verified: false,
    popularityLabel: 'Community · Workflows',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'git-vcs'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Run $uberrca to isolate the root cause of this production regression',
      'Use $ubergoal to plan and execute this multi-step refactor with verification gates',
    ],
    installRepoSlug: 'rdleclerc/agentic-uber-skills',
    tags: ['uber', 'workflow', 'rca', 'debugging', 'testing', 'lifecycle'],
    skillMdPreview: `---
name: agentic-uber-skills
description: Platform-neutral agentic workflows inspired by Uber engineering patterns ($ubergoal, $uberrca, verification loops).
---

# Agentic Uber Workflows

1. Route task scope through \`$ubergoal\` to break work into verifiable milestones.
2. Run \`$uberrca\` for root-cause analysis before proposing fixes to bugs or regressions.
3. Verify each milestone with targeted tests before closing the loop.
`,
  },
  {
    id: 'skill-cloudflare-wrangler',
    slug: 'wrangler',
    name: 'Cloudflare Wrangler CLI',
    tagline: 'Configure, develop locally, bind resources, and deploy Cloudflare projects with Wrangler.',
    description:
      'Official Cloudflare skill for managing Workers, D1, R2, KV, Queues, and Pages projects with the Wrangler CLI. Covers `wrangler.jsonc`/`wrangler.toml` bindings, type generation (`wrangler types`), secret management, local dev, and safe deployments.',
    category: 'devops-cloud',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Add an R2 bucket and D1 database binding in wrangler.jsonc and regenerate types',
      'Debug why wrangler dev fails with missing environment secrets or compatibility flags',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'wrangler', 'cli', 'workers', 'd1', 'r2', 'kv'],
    skillMdPreview: `---
name: wrangler
description: Manage Cloudflare Workers projects, bindings, secrets, local development, and deployments using the Wrangler CLI.
---

# Cloudflare Wrangler CLI

1. Inspect \`wrangler.jsonc\` or \`wrangler.toml\` and run \`wrangler types\` after binding changes.
2. Test locally with \`wrangler dev\` and verify remote resources before deploying.
3. Manage secrets via \`wrangler secret put\`—never commit secret values into config files.
`,
  },
  {
    id: 'skill-cloudflare-app-bootstrap',
    slug: 'cloudflare-app-bootstrap',
    name: 'Cloudflare App Bootstrap',
    tagline: 'Set up local environments, bindings, secrets, and verification for Workers apps.',
    description:
      'Official Cloudflare skill for bootstrapping production-ready Workers applications from scratch. Sets up local dev environments, resource bindings (KV, D1, R2, Durable Objects), secrets, and end-to-end verification checks.',
    category: 'devops-cloud',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Bootstrap a new Cloudflare Workers app with local D1 migrations and secret templates',
      'Verify bindings and health checks for this Workers starter before first deploy',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'workers', 'bootstrap', 'setup', 'bindings', 'devops'],
    skillMdPreview: `---
name: cloudflare-app-bootstrap
description: Bootstrap local environments, bindings, secrets, and verification loops for Cloudflare Workers apps.
---

# Cloudflare App Bootstrap

1. Scaffold project structure, compatibility date, and typed bindings.
2. Provision local dev state and document required secrets in \`.dev.vars.example\`.
3. Run a local smoke test against the running Worker before handing off.
`,
  },
  {
    id: 'skill-cloudflare-one',
    slug: 'cloudflare-one',
    name: 'Cloudflare One (Zero Trust)',
    tagline: 'Configure Zero Trust Access, Gateway policies, Tunnels, and legacy VPN migrations.',
    description:
      'Official Cloudflare skill for designing and configuring Cloudflare One Zero Trust architectures—including Access applications, Gateway HTTP/DNS policies, Cloudflare Tunnels (`cloudflared`), and migrations from legacy VPNs or SWGs.',
    category: 'devops-cloud',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'web-search-fetch'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Expose an internal staging dashboard securely behind Cloudflare Tunnel and Access policies',
      'Plan a phased migration from our legacy VPN to Cloudflare One Zero Trust',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'zero-trust', 'access', 'gateway', 'tunnel', 'security'],
    skillMdPreview: `---
name: cloudflare-one
description: Configure Cloudflare One Zero Trust Access, Gateway policies, Tunnels, and legacy VPN migrations.
---

# Cloudflare One (Zero Trust)

1. Map target applications, identity providers, and least-privilege Access policies.
2. Configure \`cloudflared\` tunnel ingress rules and Gateway DNS/HTTP filtering rules.
3. Verify connectivity and policy enforcement with staged rollout checks.
`,
  },
  {
    id: 'skill-cloudflare-web-perf',
    slug: 'web-perf',
    name: 'Cloudflare Web Perf Audit',
    tagline: 'Audit Core Web Vitals (FCP, LCP, TBT, CLS) and render-blocking network chains.',
    description:
      'Official Cloudflare skill for diagnosing web performance bottlenecks. Guides coding agents through measuring Core Web Vitals (FCP, LCP, TBT, CLS), tracing critical request chains, checking caching headers, and prioritizing high-impact optimizations.',
    category: 'testing-qa',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['browser-playwright', 'bash-shell', 'file-read-edit'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Audit Core Web Vitals and identify what is delaying LCP on the landing page',
      'Trace render-blocking scripts and font chains across this production build',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'performance', 'core-web-vitals', 'lcp', 'cls', 'audit'],
    skillMdPreview: `---
name: web-perf
description: Audit Core Web Vitals (FCP, LCP, TBT, CLS) and network request chains to identify performance bottlenecks.
---

# Cloudflare Web Perf Audit

1. Capture baseline FCP, LCP, TBT, and CLS metrics on a representative viewport and network profile.
2. Inspect render-blocking assets, font loading, image sizing, and cache-control headers.
3. Apply the smallest high-impact fixes and re-measure to confirm improvement.
`,
  },
  {
    id: 'skill-cloudflare-security-audit',
    slug: 'security-audit',
    name: 'Cloudflare Security Audit',
    tagline: 'Run multi-phase security audits covering auth, injection, secrets, and edge config.',
    description:
      'Official Cloudflare skill providing a structured, multi-phase codebase security audit workflow. Covers threat modeling, auth/session boundaries, injection vectors, secret exposure, dependency risks, and concrete remediation verification.',
    category: 'testing-qa',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['code-search', 'file-read-edit', 'bash-shell'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Run a multi-phase security audit across our API routes and authentication middleware',
      'Check this repository for exposed secrets, SSRF paths, and unsafe input handling',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'security', 'audit', 'appsec', 'vulnerabilities', 'review'],
    skillMdPreview: `---
name: security-audit
description: Execute multi-phase security audit workflows across codebases, APIs, auth flows, and deployment configs.
---

# Cloudflare Security Audit

1. Map trust boundaries, entry points, and sensitive data flows across the repository.
2. Inspect auth/authz checks, input validation, secret handling, and dependency advisories.
3. Report reproducible findings ranked by severity with targeted remediation diffs.
`,
  },
  {
    id: 'skill-cloudflare-building-ai-agent',
    slug: 'building-ai-agent-on-cloudflare',
    name: 'AI Agents on Cloudflare',
    tagline: 'Build stateful AI agents on Cloudflare Workers and Durable Objects with the Agents SDK.',
    description:
      'Official Cloudflare skill for architecting and deploying stateful AI agents using the Cloudflare Agents SDK, Workers, Durable Objects, SQLite-backed state, WebSockets, scheduled tasks, and MCP servers at the edge.',
    category: 'mcp-tooling',
    author: 'Cloudflare',
    sourceRepo: 'cloudflare/skills',
    sourceUrl: 'https://github.com/cloudflare/skills',
    registryName: 'Official Repo',
    verified: true,
    featured: true,
    popularityLabel: 'Official · Cloudflare',
    compatibleAgents: ['claude-code', 'openai-codex', 'github-copilot', 'cursor', 'antigravity', 'windsurf', 'cline', 'opencode'],
    requiredTools: ['bash-shell', 'file-read-edit', 'code-search', 'mcp-client'],
    bundledAssets: ['SKILL.md'],
    triggerExamples: [
      'Build a stateful chat agent with Cloudflare Durable Objects and WebSocket streaming',
      'Expose a remote MCP server on Cloudflare Workers using the Agents SDK',
    ],
    installRepoSlug: 'cloudflare/skills',
    tags: ['cloudflare', 'agents-sdk', 'durable-objects', 'mcp', 'workers', 'ai-agents'],
    skillMdPreview: `---
name: building-ai-agent-on-cloudflare
description: Build and deploy stateful AI agents and remote MCP servers on Cloudflare Workers and Durable Objects.
---

# AI Agents on Cloudflare

1. Model each agent instance as a Durable Object using the Cloudflare Agents SDK.
2. Persist conversation or task state in embedded SQLite and stream updates over WebSockets.
3. Bind required Workers AI, KV, R2, or MCP tool endpoints in \`wrangler.jsonc\` and verify locally.
`,
  },
];
