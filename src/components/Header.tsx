import React from 'react';
import {
  Check,
  ChevronDown,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import type { AgentId, AgentPlatform } from '../types/marketplace';
import {
  AgentLogo,
  type AppViewId,
  getAgentDisplayColor,
  type ThemeMode,
} from './icons';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { cn } from '../lib/utils';

interface HeaderProps {
  activeView: AppViewId;
  onSelectView: (view: AppViewId) => void;
  agents: AgentPlatform[];
  targetAgent: AgentPlatform;
  onSelectTargetAgent: (agentId: AgentId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onTriggerQuickSearch: () => void;
  skillsCount: number;
  registriesCount: number;
}

const NAV_ITEMS: Array<{
  id: AppViewId;
  label: string;
  shortLabel: string;
}> = [
  { id: 'home', label: 'Overview', shortLabel: 'Home' },
  { id: 'explore', label: 'Skills', shortLabel: 'Skills' },
  { id: 'agents-tools', label: 'Agents & Tools', shortLabel: 'Agents' },
  { id: 'registries-access', label: 'Registries', shortLabel: 'Registries' },
  { id: 'studio', label: 'Studio', shortLabel: 'Studio' },
];

export function Header({
  activeView,
  onSelectView,
  agents,
  targetAgent,
  onSelectTargetAgent,
  theme,
  onToggleTheme,
  onTriggerQuickSearch,
  skillsCount,
}: HeaderProps): React.ReactElement {
  const targetColor = getAgentDisplayColor(targetAgent, theme);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8 h-[64px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Mark matching Section 1 */}
        <button
          type="button"
          onClick={() => onSelectView('home')}
          className="flex items-center gap-2 sm:gap-3 shrink-0 cursor-pointer focus-visible:outline-none group"
          aria-label="SkillForge overview"
        >
          <img
            src="./icon.svg"
            alt=""
            className="h-7 w-7 sm:h-9 sm:w-9 rounded-[6px] sm:rounded-[8px] transition-transform duration-150 group-hover:scale-105"
          />
          <span className="font-display text-[18px] sm:text-[25px] font-semibold tracking-[-0.04em] leading-none text-[var(--text-primary)]">
            SkillForge
          </span>
        </button>

        {/* Monospace Uppercase Nav with Section 1 Block Inversion */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center h-full border-l border-[var(--border-subtle)] pl-6"
        >
          <ul className="flex items-center gap-2 h-full m-0 p-0 list-none">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <li key={item.id} className="h-full flex items-center">
                  <button
                    type="button"
                    onClick={() => onSelectView(item.id)}
                    className={cn(
                      'px-4 py-1.5 font-mono text-[13px] uppercase tracking-[0.04em] whitespace-nowrap transition-colors cursor-pointer',
                      isActive
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)]',
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utility Controls with Vertical Divider */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 h-full lg:border-l lg:border-[var(--border-subtle)] lg:pl-6 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={onTriggerQuickSearch}
            aria-label="Search skills (Command K)"
            className="h-8 w-8 sm:h-9 sm:w-9 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
          >
            <Search size={14} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-8 w-8 sm:h-9 sm:w-9 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </Button>

          {/* Lambda RGB-Shadowed Utility Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="default"
                size="sm"
                className="h-8 sm:h-9 px-2.5 sm:px-4 gap-1.5 sm:gap-2 text-[11px] sm:text-[12px]"
                aria-label={`Target coding agent: ${targetAgent.name}`}
              >
                <AgentLogo agentId={targetAgent.id} size={13} style={{ color: targetColor }} />
                <span className="max-w-[74px] sm:max-w-[120px] truncate">{targetAgent.name}</span>
                <ChevronDown size={12} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[290px]">
              <DropdownMenuLabel>// Target Coding Agent</DropdownMenuLabel>
              <p className="px-2.5 pb-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                Updates CLI install commands and paths across every skill card.
              </p>
              <DropdownMenuSeparator />
              {agents.map((agent) => {
                const isSelected = agent.id === targetAgent.id;
                const dotColor = getAgentDisplayColor(agent, theme);
                return (
                  <DropdownMenuItem
                    key={agent.id}
                    onSelect={() => onSelectTargetAgent(agent.id)}
                    className={cn(
                      'group justify-between py-2.5',
                      isSelected && 'bg-[var(--bg-well-hover)]',
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <AgentLogo
                        agentId={agent.id}
                        size={15}
                        style={{ color: dotColor }}
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-xs uppercase text-[var(--text-primary)] group-focus:text-[var(--bg-canvas)] truncate">
                          {agent.name}
                        </div>
                        <div className="font-mono text-[10px] text-[var(--text-muted)] group-focus:text-[var(--bg-canvas)]/75 truncate">
                          {agent.projectSkillPath.replace('<skill-name>', '*')}
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check size={14} className="text-[var(--brand)] shrink-0" />}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Nav Row */}
      <div className="lg:hidden border-t border-[var(--border-subtle)] px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={cn(
                'px-3 py-1 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer border',
                isActive
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] border-[var(--border-subtle)]',
              )}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>
    </header>
  );
}
