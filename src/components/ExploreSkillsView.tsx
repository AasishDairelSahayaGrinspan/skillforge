import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpDown,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  AgentId,
  AgentPlatform,
  SkillCategoryInfo,
  SkillItem,
  ToolCapability,
  ToolCapabilityId,
} from '../types/marketplace';
import {
  filterAndSortSkills,
  type FilterOptions,
} from '../utils/marketplaceHelpers';
import {
  getAgentDisplayColor,
  type ThemeMode,
} from './icons';
import { SkillCard } from './SkillCard';
import type { InspectorTabId } from './SkillInspectorModal';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

interface ExploreSkillsViewProps {
  skills: SkillItem[];
  agents: AgentPlatform[];
  categories: SkillCategoryInfo[];
  tools: ToolCapability[];
  targetAgent: AgentPlatform;
  filters: FilterOptions;
  theme: ThemeMode;
  onUpdateFilters: (patch: Partial<FilterOptions>) => void;
  onResetFilters: () => void;
  onInspectSkill: (skill: SkillItem, initialTab?: InspectorTabId) => void;
}

export function ExploreSkillsView({
  skills,
  agents,
  categories,
  tools,
  targetAgent,
  filters,
  theme,
  onUpdateFilters,
  onResetFilters,
  onInspectSkill,
}: ExploreSkillsViewProps): React.ReactElement {
  const toolMap = useMemo(
    () => new Map(tools.map((tool) => [tool.id, tool])),
    [tools],
  );
  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat])),
    [categories],
  );

  const filteredSkills = useMemo(
    () => filterAndSortSkills(skills, filters),
    [skills, filters],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of skills) counts[s.category] = (counts[s.category] ?? 0) + 1;
    return counts;
  }, [skills]);

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.agentId !== 'all' ||
    filters.categoryId !== 'all' ||
    filters.toolId !== 'all' ||
    filters.verifiedOnly;

  return (
    <div className="space-y-8 pb-20">
      {/* Minimal Editorial Filter Header */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Curated skill index
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[var(--text-secondary)]">
              Showing {filteredSkills.length} of {skills.length} portable packages for{' '}
              <span className="text-[var(--text-primary)] font-semibold">
                {targetAgent.name}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] cursor-pointer select-none">
              <Switch
                checked={filters.verifiedOnly}
                onCheckedChange={(checked) =>
                  onUpdateFilters({ verifiedOnly: Boolean(checked) })
                }
                aria-label="Show verified skills only"
              />
              Verified only
            </label>

            <div className="flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 h-9">
              <ArrowUpDown size={12} className="text-[var(--text-muted)]" />
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  onUpdateFilters({
                    sortBy: e.target.value as FilterOptions['sortBy'],
                  })
                }
                aria-label="Sort skills"
                className="bg-transparent font-mono text-xs uppercase text-[var(--text-primary)] outline-none cursor-pointer"
              >
                <option value="featured" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  Featured
                </option>
                <option value="alphabetical" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  A–Z
                </option>
                <option value="agents-count" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  Most Agents
                </option>
              </select>
            </div>

            {hasActiveFilters && (
              <Button variant="ghost" size="xs" onClick={onResetFilters}>
                <RotateCcw size={12} /> Reset
              </Button>
            )}
          </div>
        </div>

        {/* Clean Single-Border Lambda Filter Deck */}
        <div className="sf-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-2">
              <SlidersHorizontal size={11} /> // Category
            </span>
            <button
              type="button"
              onClick={() => onUpdateFilters({ categoryId: 'all' })}
              className={`sf-pill py-1 px-3 text-xs ${filters.categoryId === 'all' ? 'sf-pill-active' : ''}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    categoryId: filters.categoryId === cat.id ? 'all' : cat.id,
                  })
                }
                className={`sf-pill py-1 px-3 text-xs ${filters.categoryId === cat.id ? 'sf-pill-active' : ''}`}
              >
                {cat.name}
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-2">
              // Agent
            </span>
            <button
              type="button"
              onClick={() => onUpdateFilters({ agentId: 'all' })}
              className={`sf-pill py-1 px-3 text-xs ${filters.agentId === 'all' ? 'sf-pill-active' : ''}`}
            >
              All
            </button>
            {agents.map((agent) => {
              const color = getAgentDisplayColor(agent, theme);
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() =>
                    onUpdateFilters({
                      agentId: filters.agentId === agent.id ? 'all' : agent.id,
                    })
                  }
                  className={`sf-pill py-1 px-3 text-xs ${filters.agentId === agent.id ? 'sf-pill-active' : ''}`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  {agent.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-2">
              // Tool
            </span>
            <button
              type="button"
              onClick={() => onUpdateFilters({ toolId: 'all' })}
              className={`sf-pill py-1 px-3 text-xs ${filters.toolId === 'all' ? 'sf-pill-active' : ''}`}
            >
              Any
            </button>
            {tools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    toolId: filters.toolId === tool.id ? 'all' : tool.id,
                  })
                }
                className={`sf-pill py-1 px-3 text-xs ${filters.toolId === tool.id ? 'sf-pill-active' : ''}`}
              >
                {tool.shortLabel}
              </button>
            ))}

            {filters.query && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ query: '' })}
                className="sf-pill sf-pill-active py-1 px-3 text-xs ml-auto"
              >
                &ldquo;{filters.query}&rdquo; <X size={11} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Fynli-style 001 / 002 / 003 Spectral Gallery Grid */}
      {filteredSkills.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.03, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <SkillCard
                skill={skill}
                index={idx}
                targetAgent={targetAgent}
                allAgents={agents}
                toolMap={toolMap}
                categoryInfo={categoryMap.get(skill.category)}
                theme={theme}
                onInspect={onInspectSkill}
                onFilterByTool={(toolId: ToolCapabilityId) =>
                  onUpdateFilters({
                    toolId: filters.toolId === toolId ? 'all' : toolId,
                  })
                }
                onFilterByAgent={(agentId: AgentId) =>
                  onUpdateFilters({
                    agentId: filters.agentId === agentId ? 'all' : agentId,
                  })
                }
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="sf-card py-20 px-6 text-center space-y-4">
          <div className="mx-auto h-12 w-12 rounded-full border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-muted)]">
            <SearchX size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-lg font-normal text-[var(--text-primary)]">
              No matching skills found
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Clear a filter or try another search term.
            </p>
          </div>
          <Button onClick={onResetFilters}>Reset all filters</Button>
        </div>
      )}
    </div>
  );
}
