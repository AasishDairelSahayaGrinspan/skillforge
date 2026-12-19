import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AGENT_PLATFORMS,
  SKILL_CATEGORIES,
  SKILL_REGISTRIES,
  TOOL_CAPABILITIES,
} from './data/agentsAndRegistries';
import { SKILLS_CATALOG } from './data/skillsCatalog';
import type {
  AgentId,
  SkillItem,
  ToolCapabilityId,
} from './types/marketplace';
import type { FilterOptions } from './utils/marketplaceHelpers';
import { AgentsAndToolsView } from './components/AgentsAndToolsView';
import { AgentPromptModal } from './components/AgentPromptModal';
import { ExploreSkillsView } from './components/ExploreSkillsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { type AppViewId, type ThemeMode } from './components/icons';
import { RegistriesAndAccessView } from './components/RegistriesAndAccessView';
import {
  type InspectorTabId,
  SkillInspectorModal,
} from './components/SkillInspectorModal';
import { SkillStudioView } from './components/SkillStudioView';
import { LambdaLanding } from './sections/LambdaLanding';

const DEFAULT_FILTERS: FilterOptions = {
  query: '',
  agentId: 'all',
  categoryId: 'all',
  toolId: 'all',
  verifiedOnly: false,
  sortBy: 'featured',
};

const THEME_STORAGE_KEY = 'skillforge-theme';
const TARGET_AGENT_STORAGE_KEY = 'skillforge-target-agent';

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

function getInitialTargetAgentId(): AgentId {
  try {
    const saved = window.localStorage.getItem(TARGET_AGENT_STORAGE_KEY);
    if (saved && AGENT_PLATFORMS.some((a) => a.id === saved)) {
      return saved as AgentId;
    }
  } catch {
    // Ignore storage errors
  }
  return 'claude-code';
}

export default function App(): React.ReactElement {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeView, setActiveView] = useState<AppViewId>('home');
  const [targetAgentId, setTargetAgentId] = useState<AgentId>(
    getInitialTargetAgentId,
  );
  const [filters, setFilters] = useState<FilterOptions>(DEFAULT_FILTERS);
  const [inspectedSkill, setInspectedSkill] = useState<SkillItem | null>(null);
  const [inspectorTab, setInspectorTab] = useState<InspectorTabId>('overview');
  const [showAiPromptModal, setShowAiPromptModal] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const pendingSearchFocusRef = useRef(false);

  // Sync data-theme on root HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Persist selected target coding agent
  useEffect(() => {
    try {
      window.localStorage.setItem(TARGET_AGENT_STORAGE_KEY, targetAgentId);
    } catch {
      // Ignore storage errors
    }
  }, [targetAgentId]);

  // Focus search input after switching back to Explore view via keyboard shortcut
  useEffect(() => {
    if (activeView === 'explore' && pendingSearchFocusRef.current) {
      pendingSearchFocusRef.current = false;
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      });
    }
  }, [activeView]);

  const triggerQuickSearch = useCallback(() => {
    if (activeView !== 'explore') {
      pendingSearchFocusRef.current = true;
      setActiveView('explore');
    } else {
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    }
  }, [activeView]);

  // Global keyboard shortcuts: `/` or `⌘K` / `Ctrl+K`
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (inspectedSkill) {
          setInspectedSkill(null);
        }
        triggerQuickSearch();
        return;
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !inspectedSkill &&
        !showAiPromptModal
      ) {
        const target = event.target as HTMLElement | null;
        const tagName = target?.tagName;
        const isEditable =
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          Boolean(target?.isContentEditable);

        if (!isEditable) {
          event.preventDefault();
          triggerQuickSearch();
        }
      }

      if (
        event.key.toLowerCase() === 'f' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !inspectedSkill &&
        !showAiPromptModal
      ) {
        const target = event.target as HTMLElement | null;
        const tagName = target?.tagName;
        const isEditable =
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          Boolean(target?.isContentEditable);

        if (!isEditable) {
          event.preventDefault();
          if (document.fullscreenElement) {
            void document.exitFullscreen?.();
          } else {
            void document.documentElement.requestFullscreen?.();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedSkill, showAiPromptModal, triggerQuickSearch]);

  const targetAgent = useMemo(
    () =>
      AGENT_PLATFORMS.find((agent) => agent.id === targetAgentId) ??
      AGENT_PLATFORMS[0],
    [targetAgentId],
  );

  const toolMap = useMemo(
    () => new Map(TOOL_CAPABILITIES.map((tool) => [tool.id, tool])),
    [],
  );

  const handleSelectView = useCallback((nextView: AppViewId) => {
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateFilters = useCallback((patch: Partial<FilterOptions>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const handleInspectSkill = useCallback(
    (skill: SkillItem, initialTab: InspectorTabId = 'overview') => {
      setInspectorTab(initialTab);
      setInspectedSkill(skill);
    },
    [],
  );

  const handleJumpToToolInExplore = useCallback((toolId: ToolCapabilityId) => {
    setFilters({
      ...DEFAULT_FILTERS,
      toolId,
    });
    setActiveView('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToAgentInExplore = useCallback((agentId: AgentId) => {
    setFilters({
      ...DEFAULT_FILTERS,
      agentId,
    });
    setActiveView('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLambdaNavigate = useCallback(
    (target: string) => {
      if (target === 'action:ai-prompt') {
        setShowAiPromptModal(true);
        return;
      }
      if (target.startsWith('view:')) {
        const view = target.slice(5) as AppViewId;
        setActiveView(view);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (target.startsWith('agent:')) {
        const agentId = target.slice(6) as AgentId;
        if (AGENT_PLATFORMS.some((a) => a.id === agentId)) {
          setTargetAgentId(agentId);
          handleJumpToAgentInExplore(agentId);
        }
        return;
      }
      if (target.startsWith('tool:')) {
        const toolId = target.slice(5) as ToolCapabilityId;
        if (TOOL_CAPABILITIES.some((t) => t.id === toolId)) {
          handleJumpToToolInExplore(toolId);
        }
      }
    },
    [handleJumpToAgentInExplore, handleJumpToToolInExplore],
  );

  if (activeView === 'home') {
    return (
      <>
        <LambdaLanding onNavigate={handleLambdaNavigate} />
        <AgentPromptModal
          open={showAiPromptModal}
          skills={SKILLS_CATALOG}
          agents={AGENT_PLATFORMS}
          initialAgentId={targetAgentId}
          theme={theme}
          onClose={() => setShowAiPromptModal(false)}
        />
      </>
    );
  }

  return (
    <div className="sf-canvas-bg flex flex-col min-h-screen relative">
      {/* Persistent Top Navigation & Global Target Coding Agent Selector */}
      <Header
        activeView={activeView}
        onSelectView={handleSelectView}
        agents={AGENT_PLATFORMS}
        targetAgent={targetAgent}
        onSelectTargetAgent={setTargetAgentId}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        onTriggerQuickSearch={triggerQuickSearch}
        skillsCount={SKILLS_CATALOG.length}
        registriesCount={SKILL_REGISTRIES.length}
      />

      {/* Editorial Hero & Quick-Discovery Command Bar (shown on Explore Skills) */}
      {activeView === 'explore' && (
        <HeroSection
          agents={AGENT_PLATFORMS}
          targetAgent={targetAgent}
          theme={theme}
          skillsCount={SKILLS_CATALOG.length}
          agentsCount={AGENT_PLATFORMS.length}
          toolsCount={TOOL_CAPABILITIES.length}
          registriesCount={SKILL_REGISTRIES.length}
          searchQuery={filters.query}
          onSearchChange={(query) => handleUpdateFilters({ query })}
          searchInputRef={searchInputRef}
          activeToolFilter={filters.toolId}
          activeAgentFilter={filters.agentId}
          verifiedOnly={filters.verifiedOnly}
          sortBy={filters.sortBy}
          onQuickJumpFeatured={() => setFilters(DEFAULT_FILTERS)}
          onQuickJumpTool={(toolId) =>
            handleUpdateFilters({
              toolId: filters.toolId === toolId ? 'all' : toolId,
            })
          }
          onQuickJumpAgent={(agentId) =>
            handleUpdateFilters({
              agentId: filters.agentId === agentId ? 'all' : agentId,
            })
          }
          onQuickJumpVerified={() =>
            handleUpdateFilters({ verifiedOnly: !filters.verifiedOnly })
          }
          onNavigateView={handleSelectView}
        />
      )}

      {/* Primary View Workspace */}
      <main className="relative z-10 flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
        {activeView === 'explore' && (
          <ExploreSkillsView
            skills={SKILLS_CATALOG}
            agents={AGENT_PLATFORMS}
            categories={SKILL_CATEGORIES}
            tools={TOOL_CAPABILITIES}
            targetAgent={targetAgent}
            filters={filters}
            theme={theme}
            onUpdateFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            onInspectSkill={handleInspectSkill}
          />
        )}

        {activeView === 'agents-tools' && (
          <AgentsAndToolsView
            agents={AGENT_PLATFORMS}
            tools={TOOL_CAPABILITIES}
            skills={SKILLS_CATALOG}
            targetAgent={targetAgent}
            theme={theme}
            onSelectTargetAgent={setTargetAgentId}
            onFilterSkillsByTool={handleJumpToToolInExplore}
            onFilterSkillsByAgent={handleJumpToAgentInExplore}
          />
        )}

        {activeView === 'registries-access' && (
          <RegistriesAndAccessView
            registries={SKILL_REGISTRIES}
            agents={AGENT_PLATFORMS}
            targetAgent={targetAgent}
            theme={theme}
          />
        )}

        {activeView === 'studio' && (
          <SkillStudioView
            agents={AGENT_PLATFORMS}
            tools={TOOL_CAPABILITIES}
            targetAgent={targetAgent}
            theme={theme}
          />
        )}
        </motion.div>
      </main>

      {/* Lambda Colophon Footer */}
      <div className="relative z-10">
        <Footer onNavigate={handleLambdaNavigate} />
      </div>

      {/* Accessible Slide-Over Skill Inspector Modal / Drawer */}
      <SkillInspectorModal
        skill={inspectedSkill}
        initialTab={inspectorTab}
        targetAgent={targetAgent}
        allAgents={AGENT_PLATFORMS}
        allSkills={SKILLS_CATALOG}
        categories={SKILL_CATEGORIES}
        toolMap={toolMap}
        theme={theme}
        onClose={() => setInspectedSkill(null)}
        onSelectRelatedSkill={(related) => {
          setInspectorTab('overview');
          setInspectedSkill(related);
        }}
        onSearchTag={(tag) => {
          setFilters({
            ...DEFAULT_FILTERS,
            query: tag,
          });
          setActiveView('explore');
        }}
      />

      {/* Give to AI Agent Install Prompt Modal */}
      <AgentPromptModal
        open={showAiPromptModal}
        skills={SKILLS_CATALOG}
        agents={AGENT_PLATFORMS}
        initialAgentId={targetAgentId}
        theme={theme}
        onClose={() => setShowAiPromptModal(false)}
      />
    </div>
  );
}
