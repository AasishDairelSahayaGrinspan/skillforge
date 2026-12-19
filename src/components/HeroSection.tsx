import React from 'react';
import { Search, X } from 'lucide-react';
import type {
  AgentId,
  AgentPlatform,
  ToolCapabilityId,
} from '../types/marketplace';
import {
  type AppViewId,
  getAgentDisplayColor,
  type ThemeMode,
} from './icons';
import { Button } from './ui/button';

interface HeroSectionProps {
  agents: AgentPlatform[];
  targetAgent: AgentPlatform;
  theme: ThemeMode;
  skillsCount: number;
  agentsCount: number;
  toolsCount: number;
  registriesCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  activeToolFilter: ToolCapabilityId | 'all';
  activeAgentFilter: AgentId | 'all';
  verifiedOnly: boolean;
  sortBy: 'featured' | 'alphabetical' | 'agents-count';
  onQuickJumpFeatured: () => void;
  onQuickJumpTool: (toolId: ToolCapabilityId) => void;
  onQuickJumpAgent: (agentId: AgentId) => void;
  onQuickJumpVerified: () => void;
  onNavigateView: (view: AppViewId) => void;
}

export function HeroSection({
  targetAgent,
  theme,
  skillsCount,
  agentsCount,
  toolsCount,
  registriesCount,
  searchQuery,
  onSearchChange,
  searchInputRef,
  activeToolFilter,
  activeAgentFilter,
  verifiedOnly,
  sortBy,
  onQuickJumpFeatured,
  onQuickJumpTool,
  onQuickJumpAgent,
  onQuickJumpVerified,
  onNavigateView,
}: HeroSectionProps): React.ReactElement {
  const targetColor = getAgentDisplayColor(targetAgent, theme);

  const isFeaturedActive =
    sortBy === 'featured' &&
    activeToolFilter === 'all' &&
    activeAgentFilter === 'all' &&
    !verifiedOnly &&
    !searchQuery;

  return (
    <section className="relative z-10 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left: Lambda Editorial Display Heading */}
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--brand-text)]">
              // Open Skills Directory · Target: {targetAgent.name}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.025em] leading-[1.03] text-[var(--text-primary)]">
              Agent skills for every coding agent
            </h1>
            <div className="lambda-l-rule max-w-xl">
              <p className="font-mono text-sm leading-relaxed text-[var(--text-secondary)]">
                Portable <code className="text-[var(--text-primary)]">SKILL.md</code> packages, verified runtime tools, and install paths across {agentsCount} coding agents.
              </p>
            </div>
          </div>

          {/* Right: Actions + Search Deck */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                onClick={() => onNavigateView('studio')}
              >
                Open Studio
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigateView('agents-tools')}
              >
                Agents &amp; Tools
              </Button>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={`Search ${skillsCount} skills, tools, or repos…`}
                  aria-label="Search coding agent skills and tools"
                  className="sf-input w-full h-11 pl-10 pr-20 text-xs"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search"
                      className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  )}
                  <kbd className="sf-kbd hidden sm:inline-flex">⌘K</kbd>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={onQuickJumpFeatured}
                  className={`sf-pill ${isFeaturedActive ? 'sf-pill-active' : ''}`}
                >
                  Featured
                </button>
                <button
                  type="button"
                  onClick={() => onQuickJumpAgent(targetAgent.id)}
                  className={`sf-pill ${activeAgentFilter === targetAgent.id ? 'sf-pill-active' : ''}`}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0"
                    style={{ backgroundColor: targetColor }}
                  />
                  {targetAgent.name}
                </button>
                <button
                  type="button"
                  onClick={() => onQuickJumpTool('browser-playwright')}
                  className={`sf-pill ${activeToolFilter === 'browser-playwright' ? 'sf-pill-active' : ''}`}
                >
                  Browser
                </button>
                <button
                  type="button"
                  onClick={() => onQuickJumpTool('mcp-client')}
                  className={`sf-pill ${activeToolFilter === 'mcp-client' ? 'sf-pill-active' : ''}`}
                >
                  MCP
                </button>
                <button
                  type="button"
                  onClick={onQuickJumpVerified}
                  className={`sf-pill ${verifiedOnly ? 'sf-pill-active' : ''}`}
                >
                  Verified
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lambda 01/ 02/ 03/ 04/ Metrics Row */}
        <div
          role="region"
          aria-label="Live directory dataset metrics"
          className="grid grid-cols-2 sm:grid-cols-4 mt-10 pt-6 border-t border-[var(--border-subtle)] gap-4"
        >
          {[
            { num: '01/', label: 'Skills', value: skillsCount, view: 'explore' as AppViewId },
            { num: '02/', label: 'Agents', value: agentsCount, view: 'agents-tools' as AppViewId },
            { num: '03/', label: 'Tools', value: toolsCount, view: 'agents-tools' as AppViewId },
            { num: '04/', label: 'Registries', value: registriesCount, view: 'registries-access' as AppViewId },
          ].map((m) => (
            <button
              key={m.label}
              type="button"
              onClick={() => onNavigateView(m.view)}
              className="group text-left border-l border-[var(--border-strong)] hover:border-[var(--text-primary)] pl-4 py-1 cursor-pointer transition-colors"
            >
              <div className="font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                {m.num} {m.label.toUpperCase()}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--brand-text)] transition-colors mt-1">
                {String(m.value).padStart(2, '0')}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
