import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  ExternalLink,
  FolderSymlink,
  FolderTree,
  Globe2,
  PackageCheck,
  Terminal,
} from 'lucide-react';
import type {
  AgentPlatform,
  SkillRegistry,
} from '../types/marketplace';
import { CommandCopyBox } from './CopyButton';
import { getAgentDisplayColor, type ThemeMode } from './icons';
import { REGISTRIES_BANNER_IMAGE } from '../lib/mediaAssets';

interface RegistriesAndAccessViewProps {
  registries: SkillRegistry[];
  agents: AgentPlatform[];
  targetAgent: AgentPlatform;
  theme: ThemeMode;
}

const REGISTRY_TYPES: Array<'All' | SkillRegistry['type']> = [
  'All',
  'CLI & Registry',
  'Open Standard',
  'Official Repo',
  'Community Directory',
];

export function RegistriesAndAccessView({
  registries,
  agents,
  targetAgent,
  theme,
}: RegistriesAndAccessViewProps): React.ReactElement {
  const [selectedType, setSelectedType] = useState<'All' | SkillRegistry['type']>(
    'All',
  );

  const agentMap = useMemo(
    () => new Map(agents.map((agent) => [agent.id, agent])),
    [agents],
  );

  const filteredRegistries = useMemo(() => {
    if (selectedType === 'All') return registries;
    return registries.filter((reg) => reg.type === selectedType);
  }, [registries, selectedType]);

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('All', registries.length);
    for (const type of REGISTRY_TYPES) {
      if (type !== 'All') {
        counts.set(
          type,
          registries.filter((r) => r.type === type).length,
        );
      }
    }
    return counts;
  }, [registries]);

  const cliPlaybookSnippet = `# Install a specific skill for ${targetAgent.name} (project-scoped)
npx skills add anthropics/skills --skill frontend-design -a ${targetAgent.cliFlag}

# Install globally for ${targetAgent.name} across all repositories
npx skills add vercel-labs/agent-skills --skill react-best-practices -g -a ${targetAgent.cliFlag}

# Alternative: install via the AgentSkill.sh CLI
npx @agentskill.sh/cli install frontend-design`;

  const exampleProjectDir = targetAgent.projectSkillPath.replace(
    '<skill-name>/SKILL.md',
    'my-team-workflow',
  );
  const exampleGlobalDir = targetAgent.globalSkillPath.replace(
    '<skill-name>/SKILL.md',
    'my-personal-skill',
  );

  const manualPlacementSnippet = `# Project-scoped skill (commit to Git for your whole team)
mkdir -p ${exampleProjectDir}/{references,scripts}
$EDITOR ${exampleProjectDir}/SKILL.md

# Personal user-global skill (available in every repo for ${targetAgent.name})
mkdir -p ${exampleGlobalDir}
$EDITOR ${exampleGlobalDir}/SKILL.md`;

  const crossAgentSymlinkSnippet = `# 1. Create a single canonical source of truth in Git
mkdir -p .agents/skills

# 2. Symlink agent-specific skill directories to .agents/skills
mkdir -p .claude .codex .github .cursor .windsurf
ln -sfn ../.agents/skills .claude/skills
ln -sfn ../.agents/skills .codex/skills
ln -sfn ../.agents/skills .github/skills
ln -sfn ../.agents/skills .cursor/skills
ln -sfn ../.agents/skills .windsurf/skills

# Note: Google Antigravity & OpenCode already read .agents/skills/ natively!`;

  const getTypeBadgeClass = (type: SkillRegistry['type']): string => {
    switch (type) {
      case 'CLI & Registry':
        return 'sf-badge-featured';
      case 'Open Standard':
        return 'sf-tag-cyan';
      case 'Official Repo':
        return 'sf-badge-verified';
      case 'Community Directory':
        return 'sf-tag-amber';
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Lambda Architectural Banner */}
      <div className="relative overflow-hidden border border-[var(--border-subtle)] bg-[#0b0b0b]">
        <img
          src={REGISTRIES_BANNER_IMAGE}
          alt=""
          className="pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover object-right opacity-45 mix-blend-luminosity"
        />
        <div
          className="relative z-10 p-7 sm:p-11"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,11,11,0.96) 0%, rgba(11,11,11,0.8) 54%, rgba(11,11,11,0.3) 100%)',
          }}
        >
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#a58cff]">
              002 / Open Ecosystem
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#e7e6d9] leading-tight">
              Where to find open <code className="font-mono text-[#a58cff]">SKILL.md</code> packages
            </h2>
            <p className="font-mono text-sm text-[#b0afa6] leading-relaxed">
              Explore official maintainer repositories, universal CLI registries, the open specification standard, and community directories publishing portable agent skills.
            </p>
          </div>
        </div>
        <div className="h-[6px] w-full bg-[#6236f4]" />
      </div>

      {/* SECTION 1: SKILL REGISTRIES & ECOSYSTEMS HUB */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Filter Registries ({filteredRegistries.length})
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Choose a registry type to narrow upstream indexes.
            </p>
          </div>

          {/* Registry Type Filter Pills */}
          <div
            role="group"
            aria-label="Filter skill registries by type"
            className="flex items-center gap-1.5 flex-wrap"
          >
            {REGISTRY_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`sf-pill ${active ? 'sf-pill-active' : ''}`}
                >
                  <span>{type}</span>
                  <span className="font-mono text-[10px] opacity-75">
                    {typeCounts.get(type) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Registries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredRegistries.map((registry) => {
            const supportsTarget = registry.supportedAgents.includes(
              targetAgent.id,
            );
            return (
              <article
                key={registry.id}
                className="sf-card sf-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Top Metadata & External Link */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getTypeBadgeClass(
                            registry.type,
                          )}`}
                        >
                          {registry.type}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          by <strong className="text-[var(--text-secondary)]">{registry.maintainer}</strong>
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] pt-0.5">
                        {registry.name}
                      </h3>
                    </div>

                    <a
                      href={registry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sf-btn-secondary px-3 py-1.5 text-xs shrink-0"
                    >
                      <span>Visit</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {registry.description}
                  </p>

                  {/* Highlights */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {registry.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 text-xs text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          size={13}
                          className="text-[var(--verified)] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Supported Agents */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      <span>
                        Supported Agents ({registry.supportedAgents.length}/{agents.length})
                      </span>
                      {supportsTarget && (
                        <span className="text-[var(--verified)] font-semibold">
                          ✓ Supports {targetAgent.name}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {registry.supportedAgents.map((agentId) => {
                        const agent = agentMap.get(agentId);
                        if (!agent) return null;
                        const dotColor = getAgentDisplayColor(agent, theme);
                        return (
                          <span
                            key={agent.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-well)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: dotColor }}
                            />
                            <span>{agent.name}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Copyable CLI Example */}
                <div className="pt-3 border-t border-[var(--border-subtle)]">
                  <CommandCopyBox
                    label="Example CLI Command"
                    command={registry.installCliExample}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: 3-STEP HOW TO ACCESS & INSTALL PLAYBOOK */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--cyan)] font-semibold">
            <BookMarked size={14} />
            <span>Installation &amp; Team Operations Playbook</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            3 Ways to Access, Install &amp; Share Agent Skills
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
            Live commands below are pre-configured for your active Target Agent (
            <strong className="text-[var(--text-primary)]">
              {targetAgent.name}
            </strong>
            ). Switch the Target Agent in the header at any time to preview paths for another platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Playbook Step 1 */}
          <div className="sf-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg font-mono text-xs font-bold bg-[var(--brand-soft)] text-[var(--brand)] border border-[var(--brand-border)]">
                  STEP 01
                </span>
                <PackageCheck size={18} className="text-[var(--brand)]" />
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                CLI Package Managers
              </h3>

              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                Pull curated skills straight from GitHub repositories or community registries into{' '}
                <strong className="text-[var(--text-primary)]">
                  {targetAgent.name}
                </strong>{' '}
                using <code className="font-mono">npx skills add</code> or{' '}
                <code className="font-mono">npx @agentskill.sh/cli</code>. Pass{' '}
                <code className="font-mono">-g</code> for user-wide global installation.
              </p>
            </div>

            <CommandCopyBox
              label={`CLI Install (${targetAgent.cliFlag})`}
              command={cliPlaybookSnippet}
              multiline
              showPrompt={false}
              copyLabel="Copy Commands"
            />
          </div>

          {/* Playbook Step 2 */}
          <div className="sf-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg font-mono text-xs font-bold sf-tag-cyan">
                  STEP 02
                </span>
                <FolderTree size={18} className="text-[var(--cyan)]" />
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Manual Project vs Global Placement
              </h3>

              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                An Agent Skill is simply a folder containing a{' '}
                <code className="font-mono">SKILL.md</code> file (with{' '}
                <code className="font-mono">name</code> &amp;{' '}
                <code className="font-mono">description</code> YAML frontmatter) plus optional{' '}
                <code className="font-mono">references/</code>,{' '}
                <code className="font-mono">scripts/</code>, and{' '}
                <code className="font-mono">templates/</code>.
              </p>

              <div className="sf-well p-3 space-y-1.5 text-xs">
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">
                    Project ({targetAgent.name}):
                  </span>
                  <code className="block font-mono text-[11px] text-[var(--text-secondary)] break-all">
                    {targetAgent.projectSkillPath}
                  </code>
                </div>
                <div className="pt-1 border-t border-[var(--border-subtle)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    Global ({targetAgent.name}):
                  </span>
                  <code className="block font-mono text-[11px] text-[var(--text-secondary)] break-all">
                    {targetAgent.globalSkillPath}
                  </code>
                </div>
              </div>
            </div>

            <CommandCopyBox
              label="Manual Folder Scaffold"
              command={manualPlacementSnippet}
              multiline
              showPrompt={false}
              copyLabel="Copy Snippet"
            />
          </div>

          {/* Playbook Step 3 */}
          <div className="sf-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg font-mono text-xs font-bold sf-tag-amber">
                  STEP 03
                </span>
                <FolderSymlink size={18} className="text-[var(--amber)]" />
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Cross-Agent Team Setup (<code className="font-mono">.agents/skills/</code>)
              </h3>

              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                When teammates use different coding agents—Claude Code, OpenAI Codex, GitHub Copilot, Cursor, Windsurf, and Google Antigravity—maintain{' '}
                <strong>one single source of truth</strong> in{' '}
                <code className="font-mono">.agents/skills/</code> and link agent folders via relative symlinks.
              </p>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                <Terminal size={12} className="text-[var(--amber)]" />
                <span>Zero duplicate SKILL.md maintenance</span>
              </div>
            </div>

            <CommandCopyBox
              label="Polyglot Team Symlink Script"
              command={crossAgentSymlinkSnippet}
              multiline
              showPrompt={false}
              copyLabel="Copy Team Script"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
