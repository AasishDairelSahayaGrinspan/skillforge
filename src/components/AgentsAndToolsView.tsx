import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Minus,
  Sparkles,
  Table2,
  Terminal,
} from 'lucide-react';
import type {
  AgentId,
  AgentPlatform,
  SkillItem,
  ToolCapability,
  ToolCapabilityId,
} from '../types/marketplace';
import { CopyButton } from './CopyButton';
import { CATEGORY_IMAGES } from '../lib/mediaAssets';
import {
  AgentLogo,
  getAgentDisplayColor,
  getToolTagClass,
  type ThemeMode,
  ToolIcon,
} from './icons';

interface AgentsAndToolsViewProps {
  agents: AgentPlatform[];
  tools: ToolCapability[];
  skills: SkillItem[];
  targetAgent: AgentPlatform;
  theme: ThemeMode;
  onSelectTargetAgent: (agentId: AgentId) => void;
  onFilterSkillsByTool: (toolId: ToolCapabilityId) => void;
  onFilterSkillsByAgent: (agentId: AgentId) => void;
}

const TOOL_GROUPS: Array<{
  category: ToolCapability['category'];
  subtitle: string;
}> = [
  {
    category: 'Core Runtime',
    subtitle:
      'Foundational local filesystem, shell execution, and codebase retrieval primitives.',
  },
  {
    category: 'External & Web',
    subtitle:
      'Browser automation, Model Context Protocol servers, and live documentation retrieval.',
  },
  {
    category: 'Orchestration',
    subtitle:
      'Version control workflows, isolated git worktrees, and parallel subagent delegation.',
  },
];

export function AgentsAndToolsView({
  agents,
  tools,
  skills,
  targetAgent,
  theme,
  onSelectTargetAgent,
  onFilterSkillsByTool,
  onFilterSkillsByAgent,
}: AgentsAndToolsViewProps): React.ReactElement {
  const skillCountByTool = useMemo(() => {
    const map = new Map<ToolCapabilityId, number>();
    for (const tool of tools) {
      map.set(
        tool.id,
        skills.filter((s) => s.requiredTools.includes(tool.id)).length,
      );
    }
    return map;
  }, [skills, tools]);

  const skillCountByAgent = useMemo(() => {
    const map = new Map<AgentId, number>();
    for (const agent of agents) {
      map.set(
        agent.id,
        skills.filter((s) => s.compatibleAgents.includes(agent.id)).length,
      );
    }
    return map;
  }, [skills, agents]);

  return (
    <div className="space-y-12 pb-16">
      {/* Lambda Architectural Banner */}
      <div className="relative overflow-hidden border border-[var(--border-subtle)] bg-[#0b0b0b]">
        <img
          src={CATEGORY_IMAGES['devops-cloud']}
          alt=""
          className="pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover opacity-40 mix-blend-luminosity"
        />
        <div
          className="relative z-10 p-7 sm:p-11"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,11,11,0.96) 0%, rgba(11,11,11,0.8) 54%, rgba(11,11,11,0.35) 100%)',
          }}
        >
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#a58cff]">
              001 / Runtime Matrix
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#e7e6d9] leading-tight">
              {agents.length} coding agents &amp; tool capabilities
            </h2>
            <p className="font-mono text-sm text-[#b0afa6] leading-relaxed">
              Every <code className="text-[#e7e6d9]">SKILL.md</code> orchestrates native runtime tools. Compare shell access, MCP support, subagents, rules files, and config paths side by side.
            </p>
          </div>
        </div>
        <div className="h-[6px] w-full bg-[#6236f4]" />
      </div>

      {/* SECTION 1: TOOL CAPABILITIES SHOWCASE */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Core Tool Capabilities
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Click any capability below to filter the skills directory to packages powered by that tool.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {TOOL_GROUPS.map((group) => {
            const groupTools = tools.filter(
              (t) => t.category === group.category,
            );
            return (
              <div key={group.category} className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold ${getToolTagClass(
                        group.category,
                      )}`}
                    >
                      {group.category}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {group.subtitle}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupTools.map((tool) => {
                    const count = skillCountByTool.get(tool.id) ?? 0;
                    const supportingAgentsCount = agents.filter((a) =>
                      a.supportedTools.includes(tool.id),
                    ).length;

                    return (
                      <div
                        key={tool.id}
                        className="sf-card sf-card-interactive p-4 sm:p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${getToolTagClass(
                                  tool.category,
                                )}`}
                              >
                                <ToolIcon toolId={tool.id} size={17} />
                              </div>
                              <div>
                                <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                                  {tool.name}
                                </h3>
                                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                                  {supportingAgentsCount}/{agents.length} agents native
                                </div>
                              </div>
                            </div>

                            <code className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-well)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                              {tool.shortLabel}
                            </code>
                          </div>

                          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                            {tool.description}
                          </p>

                          <div className="space-y-1.5">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                              Agent Tool Implementations
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {tool.exampleTools.map((example) => (
                                <code
                                  key={example}
                                  className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-well)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                                >
                                  {example}
                                </code>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                          <span className="text-xs font-mono text-[var(--text-muted)]">
                            {count} catalog skills
                          </span>
                          <button
                            type="button"
                            onClick={() => onFilterSkillsByTool(tool.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
                          >
                            <span>Filter {count} skills</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: 8 CODING AGENT PLATFORMS DIRECTORY */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--cyan)] font-semibold">
            <Cpu size={14} />
            <span>Platform Reference &amp; Paths</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Coding Agent Platforms &amp; Configuration Architecture
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
            Exact project skill directories, shared fallback folders, global user locations, companion rules files, MCP configurations, and built-in tool names across all {agents.length} major coding agents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {agents.map((agent) => {
            const agentColor = getAgentDisplayColor(agent, theme);
            const isTarget = agent.id === targetAgent.id;
            const compatibleCount = skillCountByAgent.get(agent.id) ?? 0;

            return (
              <article
                key={agent.id}
                className="sf-card overflow-hidden flex flex-col justify-between"
              >
                {/* Top Accent Strip */}
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: agentColor }}
                />

                <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-5">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-well)] shrink-0"
                            style={{ color: agentColor }}
                          >
                            <AgentLogo agentId={agent.id} size={15} />
                          </span>
                          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                            {agent.name}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg-well)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                            {agent.vendor}
                          </span>
                          <code className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-well)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                            -a {agent.cliFlag}
                          </code>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                          {agent.tagline}
                        </p>
                      </div>

                      {isTarget ? (
                        <span className="sf-badge-verified py-1 px-2.5">
                          <CheckCircle2 size={12} />
                          <span>Active Target Agent</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectTargetAgent(agent.id)}
                          className="sf-btn-secondary px-2.5 py-1.5 text-xs"
                        >
                          <Sparkles size={12} className="text-[var(--brand)]" />
                          <span>Set as Target</span>
                        </button>
                      )}
                    </div>

                    {/* Exact Skill & Config File Paths Table */}
                    <div className="sf-terminal p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#92928a] shrink-0">
                          Project Skill Path
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <code className="font-mono text-[11px] text-[#e7e6d9] truncate">
                            {agent.projectSkillPath}
                          </code>
                          <CopyButton
                            text={agent.projectSkillPath}
                            label=""
                            size="xs"
                            variant="ghost"
                            className="text-[#b0afa6] hover:text-[#0b0b0b]"
                            ariaLabel={`Copy ${agent.name} project skill path`}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#262625]">
                        <span className="text-[11px] text-[#92928a] shrink-0">
                          Shared Fallback
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <code className="font-mono text-[11px] text-[#b0afa6] truncate">
                            {agent.sharedFallbackPath}
                          </code>
                          <CopyButton
                            text={agent.sharedFallbackPath}
                            label=""
                            size="xs"
                            variant="ghost"
                            className="text-[#b0afa6] hover:text-[#0b0b0b]"
                            ariaLabel={`Copy ${agent.name} shared fallback path`}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#262625]">
                        <span className="text-[11px] text-[#92928a] shrink-0">
                          Global Skill Path
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <code className="font-mono text-[11px] text-[#b0afa6] truncate">
                            {agent.globalSkillPath}
                          </code>
                          <CopyButton
                            text={agent.globalSkillPath}
                            label=""
                            size="xs"
                            variant="ghost"
                            className="text-[#b0afa6] hover:text-[#0b0b0b]"
                            ariaLabel={`Copy ${agent.name} global skill path`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 border-t border-[#262625]">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[11px] text-[#92928a]">
                            Rules:
                          </span>
                          <code className="font-mono text-[11px] text-[#e7e6d9] truncate">
                            {agent.rulesFilePath}
                          </code>
                        </div>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[11px] text-[#92928a]">
                            MCP:
                          </span>
                          <code className="font-mono text-[11px] text-[#e7e6d9] truncate">
                            {agent.mcpConfigPath}
                          </code>
                        </div>
                      </div>
                    </div>

                    {/* Native Built-in Tool Names & Customization Surfaces */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                          <Terminal size={11} className="text-[var(--brand)]" />
                          <span>Native Built-in Tools ({agent.nativeToolNames.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {agent.nativeToolNames.map((toolName) => (
                            <code
                              key={toolName}
                              className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-well)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                            >
                              {toolName}
                            </code>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          Customization Surfaces
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {agent.customizationTypes.map((surface) => (
                            <span
                              key={surface}
                              className="px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-well)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                            >
                              {surface}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Invocation Method */}
                    <div className="sf-well p-3 space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        Skill Discovery &amp; Invocation
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {agent.invocationMethod}
                      </p>
                    </div>

                    {/* Quick Start Steps */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        Quick-Start Playbook
                      </div>
                      <ol className="space-y-1.5">
                        {agent.quickStartSteps.map((step, index) => (
                          <li
                            key={step}
                            className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed"
                          >
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.2 rounded bg-[var(--bg-well)] text-[var(--text-primary)] border border-[var(--border-subtle)] shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Card Footer: Docs / Product Links + Browse X Skills CTA */}
                  <div className="pt-4 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <a
                        href={agent.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sf-btn-secondary px-2.5 py-1.5 text-xs"
                      >
                        <BookOpen size={12} />
                        <span>Docs</span>
                        <ExternalLink size={11} className="text-[var(--text-muted)]" />
                      </a>
                      <a
                        href={agent.repoOrProductUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sf-btn-secondary px-2.5 py-1.5 text-xs"
                      >
                        <span>Product</span>
                        <ExternalLink size={11} className="text-[var(--text-muted)]" />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => onFilterSkillsByAgent(agent.id)}
                      className="sf-btn-primary px-3.5 py-1.5 text-xs"
                    >
                      <span>
                        Browse {compatibleCount} skills for {agent.name} →
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: RESPONSIVE AGENT × TOOL CAPABILITY COMPARISON MATRIX */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--amber)] font-semibold">
            <Table2 size={14} />
            <span>Cross-Platform Matrix</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Agent × Tool Capability &amp; Config Path Matrix
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Side-by-side comparison of native runtime capabilities and canonical configuration paths across all {agents.length} coding agents.
          </p>
        </div>

        <div className="sf-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="border-b border-[var(--border-strong)] bg-[var(--bg-well)]/70">
                  <th className="py-3 px-4 text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)] sticky left-0 bg-[var(--bg-well)] z-10">
                    Coding Agent
                  </th>
                  {tools.map((tool) => (
                    <th
                      key={tool.id}
                      className="py-3 px-2.5 text-center text-[11px] font-mono font-semibold text-[var(--text-secondary)]"
                      title={tool.name}
                    >
                      <button
                        type="button"
                        onClick={() => onFilterSkillsByTool(tool.id)}
                        className="inline-flex flex-col items-center gap-1 hover:text-[var(--brand)] transition-colors cursor-pointer"
                      >
                        <ToolIcon toolId={tool.id} size={13} />
                        <span>{tool.shortLabel}</span>
                      </button>
                    </th>
                  ))}
                  <th className="py-3 px-3.5 text-[11px] font-mono font-semibold text-[var(--text-secondary)]">
                    Project Skill Path
                  </th>
                  <th className="py-3 px-3.5 text-[11px] font-mono font-semibold text-[var(--text-secondary)]">
                    Rules &amp; MCP Config
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                {agents.map((agent) => {
                  const dotColor = getAgentDisplayColor(agent, theme);
                  const isTarget = agent.id === targetAgent.id;
                  return (
                    <tr
                      key={agent.id}
                      className={`transition-colors ${
                        isTarget
                          ? 'bg-[var(--brand-soft)]/45'
                          : 'hover:bg-[var(--bg-well)]/45'
                      }`}
                    >
                      <td className="py-3 px-4 sticky left-0 bg-[var(--bg-card)] z-10 border-r border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: dotColor }}
                          />
                          <div>
                            <div className="font-display font-bold text-[var(--text-primary)] whitespace-nowrap">
                              {agent.name}
                            </div>
                            <code className="text-[10px] font-mono text-[var(--text-muted)]">
                              -a {agent.cliFlag}
                            </code>
                          </div>
                        </div>
                      </td>

                      {tools.map((tool) => {
                        const supported = agent.supportedTools.includes(tool.id);
                        return (
                          <td
                            key={tool.id}
                            className="py-3 px-2.5 text-center"
                          >
                            {supported ? (
                              <span
                                className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[var(--verified-soft)] text-[var(--verified)] border border-[var(--verified-border)]"
                                title={`${agent.name} supports ${tool.name}`}
                              >
                                <Check size={13} />
                              </span>
                            ) : (
                              <span
                                className="inline-flex items-center justify-center w-6 h-6 rounded-md text-[var(--text-muted)] opacity-50"
                                title={`${tool.name} via external MCP / setup`}
                              >
                                <Minus size={13} />
                              </span>
                            )}
                          </td>
                        );
                      })}

                      <td className="py-3 px-3.5 font-mono text-[11px] text-[var(--text-primary)] whitespace-nowrap">
                        <div>{agent.projectSkillPath}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          Global: {agent.globalSkillPath}
                        </div>
                      </td>

                      <td className="py-3 px-3.5 font-mono text-[11px] text-[var(--text-secondary)] whitespace-nowrap">
                        <div>Rules: {agent.rulesFilePath}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          MCP: {agent.mcpConfigPath}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
