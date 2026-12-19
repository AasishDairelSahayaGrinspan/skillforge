import React, { useState } from 'react';
import type {
  AgentId,
  AgentPlatform,
  SkillCategoryInfo,
  SkillItem,
  ToolCapability,
  ToolCapabilityId,
} from '../types/marketplace';
import { CATEGORY_IMAGES } from '../lib/mediaAssets';
import { buildInstallCommands } from '../utils/marketplaceHelpers';
import { CopyButton } from './CopyButton';
import {
  getAgentDisplayColor,
  type ThemeMode,
} from './icons';

interface SkillCardProps {
  skill: SkillItem;
  index?: number;
  targetAgent: AgentPlatform;
  allAgents: AgentPlatform[];
  toolMap: Map<ToolCapabilityId, ToolCapability>;
  categoryInfo?: SkillCategoryInfo;
  theme: ThemeMode;
  onInspect: (
    skill: SkillItem,
    initialTab?: 'overview' | 'install' | 'source-info' | 'skill-md',
  ) => void;
  onFilterByTool?: (toolId: ToolCapabilityId) => void;
  onFilterByAgent?: (agentId: AgentId) => void;
}

export function SkillCard({
  skill,
  index = 0,
  targetAgent,
  allAgents,
  toolMap,
  categoryInfo,
  theme,
  onInspect,
  onFilterByTool,
  onFilterByAgent,
}: SkillCardProps): React.ReactElement {
  const [pathScope, setPathScope] = useState<'project' | 'global'>('project');
  const install = buildInstallCommands(skill, targetAgent);
  const targetColor = getAgentDisplayColor(targetAgent, theme);
  const serial = String(index + 1).padStart(3, '0');
  const art = CATEGORY_IMAGES[skill.category];

  const compatibleAgentObjects = allAgents.filter((a) =>
    skill.compatibleAgents.includes(a.id),
  );

  return (
    <div className="group flex flex-col h-full">
      <article className="relative flex flex-col justify-between flex-1 min-h-[360px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-terminal)] p-6 transition-colors duration-300 group-hover:border-[var(--border-strong)]">
        {/* Monochrome-to-Color Artwork matching Section 6 (The Engines) */}
        <img
          src={art}
          alt=""
          loading="lazy"
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-[-4%] h-[62%] w-[75%] object-contain opacity-35 mix-blend-luminosity transition-all duration-500 group-hover:opacity-65 group-hover:mix-blend-normal"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, rgba(11,11,11,0.65) 0%, rgba(11,11,11,0.88) 48%, rgba(0,0,0,0.96) 100%)'
                : 'linear-gradient(180deg, rgba(11,11,11,0.72) 0%, rgba(11,11,11,0.9) 48%, rgba(11,11,11,0.98) 100%)',
          }}
        />

        {/* Top: Serial Number (001/) + Suisse Title + Description */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#92928a] group-hover:text-[#e7e6d9] transition-colors">
              {serial}/
            </span>
            {skill.verified && (
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#4ade80]/40 text-[#4ade80]">
                // verified
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onInspect(skill, 'overview')}
            className="text-left block w-full cursor-pointer"
          >
            <h3 className="font-display text-[1.45rem] font-semibold tracking-[-0.02em] leading-[1.2] text-[#e7e6d9] group-hover:text-white transition-colors">
              {skill.name}
            </h3>
          </button>

          <p className="font-mono text-[13px] leading-[1.55] text-[#b0afa6] line-clamp-2">
            {skill.tagline}
          </p>

          {/* Uppercase Monospace Tool & Category Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#92928a] border border-[#262625] px-2 py-0.5">
              {categoryInfo?.name ?? skill.category}
            </span>
            {skill.requiredTools.slice(0, 2).map((toolId) => {
              const info = toolMap.get(toolId);
              return (
                <button
                  key={toolId}
                  type="button"
                  onClick={() => onFilterByTool?.(toolId)}
                  className="font-mono text-[10px] uppercase tracking-wider text-[#b0afa6] border border-[#262625] hover:bg-[#e7e6d9] hover:text-[#0b0b0b] hover:border-[#e7e6d9] px-2 py-0.5 transition-colors cursor-pointer"
                >
                  {info?.shortLabel ?? toolId}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom: Sharp Terminal Command + Lambda Curly-Brace { INSPECT } */}
        <div className="relative z-10 mt-auto pt-12 space-y-3.5">
          <div className="flex items-center gap-2 border border-[#262625] bg-[#0b0b0b] px-3 py-2">
            <span className="font-mono text-[11px] text-[#6236f4] select-none">$</span>
            <code className="font-mono text-[11px] truncate flex-1 text-[#e7e6d9]">
              {install.npxSkills}
            </code>
            <button
              type="button"
              onClick={() =>
                setPathScope((p) => (p === 'project' ? 'global' : 'project'))
              }
              className="font-mono text-[10px] uppercase tracking-wider text-[#92928a] hover:text-[#e7e6d9] cursor-pointer shrink-0"
              title="Toggle project/global path"
            >
              {pathScope}
            </button>
            <CopyButton
              text={install.npxSkills}
              label=""
              copiedLabel=""
              variant="ghost"
              ariaLabel={`Copy install command for ${targetAgent.name}`}
              className="h-6 w-6 px-0 shrink-0 text-[#b0afa6] hover:text-[#0b0b0b]"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#92928a] truncate">
                //{skill.sourceRepo.split('/')[0]}
              </span>
              <div className="hidden sm:flex items-center gap-1 ml-1">
                {compatibleAgentObjects.slice(0, 5).map((agent) => {
                  const dotColor = getAgentDisplayColor(agent, 'dark');
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => onFilterByAgent?.(agent.id)}
                      title={`Filter by ${agent.name}`}
                      aria-label={`Filter by ${agent.name}`}
                      className="h-2 w-2 cursor-pointer transition-transform hover:scale-125"
                      style={{
                        backgroundColor: dotColor,
                        outline:
                          agent.id === targetAgent.id
                            ? `1px solid ${targetColor}`
                            : 'none',
                        outlineOffset: '1px',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onInspect(skill, 'overview')}
              className="lambda-brace-link text-xs text-[#e7e6d9] cursor-pointer shrink-0"
            >
              Inspect
            </button>
          </div>
        </div>
      </article>

      {/* Lambda Section 6 Indicator Bar */}
      <div className="h-[8px] w-full bg-[#e7e6d9] group-hover:bg-[#6236f4] transition-colors duration-300 mt-1.5" />
    </div>
  );
}
