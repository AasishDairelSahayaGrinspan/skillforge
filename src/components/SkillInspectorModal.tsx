import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  FolderTree,
  GitFork,
  Layers,
  MessageSquareCode,
  Sparkles,
  Tag,
  Terminal,
  User,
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
import { CATEGORY_IMAGES } from '../lib/mediaAssets';
import {
  buildInstallCommands,
  downloadTextFile,
} from '../utils/marketplaceHelpers';
import { CommandCopyBox, CopyButton } from './CopyButton';
import {
  CategoryIcon,
  getAgentDisplayColor,
  getToolTagClass,
  type ThemeMode,
  ToolIcon,
} from './icons';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export type InspectorTabId =
  | 'overview'
  | 'install'
  | 'source-info'
  | 'skill-md';

interface SkillInspectorModalProps {
  skill: SkillItem | null;
  initialTab?: InspectorTabId;
  targetAgent: AgentPlatform;
  allAgents: AgentPlatform[];
  allSkills: SkillItem[];
  categories: SkillCategoryInfo[];
  toolMap: Map<ToolCapabilityId, ToolCapability>;
  theme: ThemeMode;
  onClose: () => void;
  onSelectRelatedSkill: (skill: SkillItem) => void;
  onSearchTag: (tag: string) => void;
}

function renderHighlightedSkillMd(markdown: string): React.ReactNode {
  const lines = markdown.split('\n');
  let frontmatterCount = 0;

  return lines.map((line, index) => {
    let className = 'text-slate-200';
    if (line.trim() === '---' && frontmatterCount < 2) {
      frontmatterCount += 1;
      className = 'sf-md-delimiter';
    } else if (frontmatterCount === 1 && /^[a-zA-Z0-9_-]+:/.test(line)) {
      const colonIdx = line.indexOf(':');
      return (
        <div key={index} className="leading-6">
          <span className="sf-md-key">{line.slice(0, colonIdx + 1)}</span>
          <span className="text-emerald-200">{line.slice(colonIdx + 1)}</span>
        </div>
      );
    } else if (/^#{1,4}\s/.test(line)) {
      className = 'sf-md-heading';
    } else if (/^\s*([-*]|\d+\.)\s/.test(line)) {
      className = 'text-slate-100';
    } else if (/^```/.test(line.trim())) {
      className = 'text-cyan-300';
    }

    return (
      <div key={index} className={`leading-6 ${className}`}>
        {line || ' '}
      </div>
    );
  });
}

export function SkillInspectorModal({
  skill,
  initialTab = 'overview',
  targetAgent,
  allAgents,
  allSkills,
  categories,
  toolMap,
  theme,
  onClose,
  onSelectRelatedSkill,
  onSearchTag,
}: SkillInspectorModalProps): React.ReactElement {
  const [activeTab, setActiveTab] = useState<InspectorTabId>(initialTab);
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>(targetAgent.id);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, skill?.id]);

  useEffect(() => {
    if (!skill) return;
    if (skill.compatibleAgents.includes(targetAgent.id)) {
      setSelectedAgentId(targetAgent.id);
    } else {
      setSelectedAgentId(skill.compatibleAgents[0] ?? targetAgent.id);
    }
  }, [skill, targetAgent.id]);

  const categoryInfo = skill
    ? categories.find((c) => c.id === skill.category)
    : undefined;
  const activeAgent =
    allAgents.find((a) => a.id === selectedAgentId) ?? targetAgent;
  const install = skill ? buildInstallCommands(skill, activeAgent) : null;
  const isAgentCompatible = skill
    ? skill.compatibleAgents.includes(activeAgent.id)
    : false;
  const activeAgentColor = getAgentDisplayColor(activeAgent, theme);

  const relatedSkills = skill
    ? allSkills
        .filter((s) => s.id !== skill.id && s.category === skill.category)
        .slice(0, 3)
    : [];

  return (
    <Dialog open={Boolean(skill)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sf-animate-drawer p-0 overflow-hidden">
        {skill && install && (
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as InspectorTabId)}
            className="flex flex-col h-full min-h-0"
          >
            {/* Lambda Architectural Header Banner */}
            <div className="relative shrink-0 overflow-hidden border-b border-[var(--border-subtle)] bg-[#0b0b0b]">
              <img
                src={CATEGORY_IMAGES[skill.category]}
                alt=""
                className="pointer-events-none absolute right-0 top-0 h-full w-2/3 object-cover opacity-35 mix-blend-luminosity"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(11,11,11,0.96) 0%, rgba(11,11,11,0.78) 60%, rgba(11,11,11,0.45) 100%)',
                }}
              />
              <div className="relative z-10 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="glass"
                        className="gap-1.5 text-[10px]"
                      >
                        <CategoryIcon
                          iconName={categoryInfo?.iconName ?? 'Layers'}
                          size={12}
                        />
                        {categoryInfo?.name ?? skill.category}
                      </Badge>
                      {skill.featured && (
                        <Badge
                          variant="brand"
                          className="bg-[#6236f4] text-[#e7e6d9] border-[#6236f4]"
                        >
                          <Sparkles size={11} /> Featured
                        </Badge>
                      )}
                      {skill.verified && (
                        <Badge
                          variant="verified"
                          className="bg-[#4ade80]/15 border-[#4ade80]/40 text-[#4ade80]"
                        >
                          <CheckCircle2 size={11} /> Verified
                        </Badge>
                      )}
                    </div>

                    <DialogTitle className="text-[#e7e6d9]">
                      {skill.name}
                    </DialogTitle>
                    <DialogDescription className="font-mono text-xs text-[#b0afa6] max-w-2xl">
                      {skill.tagline}
                    </DialogDescription>
                  </div>

                  <DialogClose asChild>
                    <Button
                      variant="glass"
                      size="icon"
                      aria-label="Close skill inspector"
                      className="shrink-0"
                    >
                      <X size={17} />
                    </Button>
                  </DialogClose>
                </div>

                {/* Accessible Radix Tabs Bar */}
                <div className="mt-5">
                  <TabsList className="w-full justify-start overflow-x-auto bg-[#0b0b0b] border-[#262625]">
                    <TabsTrigger
                      value="overview"
                      className="text-[#b0afa6] hover:text-[#e7e6d9] data-[state=active]:bg-[#e7e6d9] data-[state=active]:text-[#0b0b0b]"
                    >
                      <Layers size={13} /> Overview &amp; Tools
                    </TabsTrigger>
                    <TabsTrigger
                      value="install"
                      className="text-[#b0afa6] hover:text-[#e7e6d9] data-[state=active]:bg-[#e7e6d9] data-[state=active]:text-[#0b0b0b]"
                    >
                      <Terminal size={13} /> How to Access
                    </TabsTrigger>
                    <TabsTrigger
                      value="source-info"
                      className="text-[#b0afa6] hover:text-[#e7e6d9] data-[state=active]:bg-[#e7e6d9] data-[state=active]:text-[#0b0b0b]"
                    >
                      <BookOpen size={13} /> Where to Find
                    </TabsTrigger>
                    <TabsTrigger
                      value="skill-md"
                      className="text-[#b0afa6] hover:text-[#e7e6d9] data-[state=active]:bg-[#e7e6d9] data-[state=active]:text-[#0b0b0b]"
                    >
                      <FileCode2 size={13} /> SKILL.md
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>
            </div>

            {/* Scrollable Tab Panels */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* TAB 1: Overview & Tools */}
              <TabsContent value="overview" className="space-y-6 mt-0">
                <section className="space-y-2">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    What This Skill Does
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {skill.description}
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Required Coding Agent Tools ({skill.requiredTools.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {skill.requiredTools.map((toolId) => {
                      const info = toolMap.get(toolId);
                      return (
                        <div key={toolId} className="sf-card p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${getToolTagClass(
                                info?.category,
                              )}`}
                            >
                              <ToolIcon toolId={toolId} size={12} />
                              {info?.name ?? toolId}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">
                              {info?.category}
                            </span>
                          </div>
                          {info && (
                            <>
                              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                {info.description}
                              </p>
                              <div className="flex flex-wrap gap-1 pt-0.5">
                                {info.exampleTools.slice(0, 4).map((ex) => (
                                  <code
                                    key={ex}
                                    className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-well)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                                  >
                                    {ex}
                                  </code>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="space-y-2.5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-2">
                    <FolderTree size={14} className="text-[var(--cyan)]" />
                    Bundled Package Assets
                  </h3>
                  <div className="sf-well p-3.5 flex flex-wrap gap-2">
                    {skill.bundledAssets.map((asset) => (
                      <code
                        key={asset}
                        className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                      >
                        <FileText size={12} className="text-[var(--brand)]" />
                        {asset}
                      </code>
                    ))}
                  </div>
                </section>

                <section className="space-y-2.5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-2">
                    <MessageSquareCode size={14} className="text-[var(--verified)]" />
                    Trigger Prompt Examples
                  </h3>
                  <div className="space-y-2">
                    {skill.triggerExamples.map((prompt, i) => (
                      <div
                        key={i}
                        className="sf-well p-3 flex items-center justify-between gap-3"
                      >
                        <p className="text-xs sm:text-sm text-[var(--text-primary)] font-mono">
                          &ldquo;{prompt}&rdquo;
                        </p>
                        <CopyButton
                          text={prompt}
                          label="Copy"
                          copiedLabel="Copied!"
                          variant="subtle"
                          className="shrink-0 text-[11px] h-7 px-2.5"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </TabsContent>

              {/* TAB 2: How to Access & Install */}
              <TabsContent value="install" className="space-y-5 mt-0">
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Select Coding Agent Runtime
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {allAgents.map((agent) => {
                      const isCompat = skill.compatibleAgents.includes(agent.id);
                      const isSelected = agent.id === activeAgent.id;
                      const dotColor = getAgentDisplayColor(agent, theme);
                      return (
                        <button
                          key={agent.id}
                          type="button"
                          onClick={() => setSelectedAgentId(agent.id)}
                          className={`sf-pill text-xs py-1.5 px-3 ${
                            isSelected ? 'sf-pill-active' : ''
                          } ${!isCompat ? 'opacity-65' : ''}`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: dotColor }}
                          />
                          {agent.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!isAgentCompatible && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                    <AlertTriangle size={15} className="shrink-0 mt-0.5 text-amber-400" />
                    <p>
                      Not listed as officially verified for <strong>{activeAgent.name}</strong> yet, but you can still place the open <code className="font-mono">SKILL.md</code> manually below.
                    </p>
                  </div>
                )}

                <CommandCopyBox
                  label={`1. Official skills.sh CLI (${activeAgent.name})`}
                  command={install.npxSkills}
                />

                <CommandCopyBox
                  label="2. AgentSkill.sh Registry CLI (ags)"
                  command={install.agsCli}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sf-well p-3.5 space-y-1.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Project Path (Team Git)
                    </div>
                    <code className="block font-mono text-xs text-[var(--cyan)] break-all">
                      {install.projectPath}
                    </code>
                  </div>
                  <div className="sf-well p-3.5 space-y-1.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Global Path (Personal)
                    </div>
                    <code className="block font-mono text-xs text-[var(--violet)] break-all">
                      {install.globalPath}
                    </code>
                  </div>
                </div>

                <div className="sf-card p-4 space-y-2 border-[var(--border-strong)]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeAgentColor }}
                    />
                    How {activeAgent.name} Invokes This Skill
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {activeAgent.invocationMethod}
                  </p>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">
                    Rules file: <code className="text-[var(--text-primary)]">{activeAgent.rulesFilePath}</code> · MCP config:{' '}
                    <code className="text-[var(--text-primary)]">{activeAgent.mcpConfigPath}</code>
                  </div>
                </div>

                <CommandCopyBox
                  label={`3. Manual Shell Setup Script (${activeAgent.name})`}
                  command={install.manualShell}
                  multiline
                />
              </TabsContent>

              {/* TAB 3: Where to Find */}
              <TabsContent value="source-info" className="space-y-6 mt-0">
                <div className="sf-card p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 font-mono text-xs text-[var(--brand-text)]">
                        <GitFork size={13} />
                        {skill.sourceRepo}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        Upstream Source &amp; Registry
                      </h3>
                    </div>
                    <Button asChild size="sm">
                      <a
                        href={skill.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Repository <ExternalLink size={13} />
                      </a>
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="sf-well p-3 space-y-1">
                      <div className="text-[var(--text-muted)] font-mono text-[10px] uppercase flex items-center gap-1">
                        <User size={11} /> Author
                      </div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {skill.author}
                      </div>
                    </div>
                    <div className="sf-well p-3 space-y-1">
                      <div className="text-[var(--text-muted)] font-mono text-[10px] uppercase">
                        Registry
                      </div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {skill.registryName}
                      </div>
                    </div>
                    <div className="sf-well p-3 space-y-1">
                      <div className="text-[var(--text-muted)] font-mono text-[10px] uppercase">
                        Adoption
                      </div>
                      <div className="font-semibold text-[var(--verified)]">
                        {skill.popularityLabel}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Tag size={11} /> Discovery Tags
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            onSearchTag(tag);
                            onClose();
                          }}
                          className="sf-pill text-[11px] py-1 px-2.5"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {relatedSkills.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      More in {categoryInfo?.name ?? skill.category}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {relatedSkills.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectRelatedSkill(rel)}
                          className="sf-card sf-card-interactive p-3.5 text-left cursor-pointer space-y-1"
                        >
                          <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                            {rel.name}
                          </div>
                          <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2">
                            {rel.tagline}
                          </p>
                          <div className="font-mono text-[10px] text-[var(--brand-text)] pt-1">
                            Inspect →
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* TAB 4: SKILL.md Source */}
              <TabsContent value="skill-md" className="space-y-4 mt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono text-xs text-[var(--text-secondary)]">
                    Previewing <code className="text-[var(--text-primary)]">{skill.slug}/SKILL.md</code>
                  </div>
                  <div className="flex items-center gap-2">
                    <CopyButton
                      text={skill.skillMdPreview}
                      label="Copy SKILL.md"
                      copiedLabel="Copied!"
                      variant="subtle"
                    />
                    <Button
                      size="sm"
                      onClick={() =>
                        downloadTextFile('SKILL.md', skill.skillMdPreview)
                      }
                    >
                      <Download size={13} /> Download SKILL.md
                    </Button>
                  </div>
                </div>
                <pre className="sf-terminal p-4 overflow-x-auto text-xs font-mono leading-relaxed">
                  {renderHighlightedSkillMd(skill.skillMdPreview)}
                </pre>
              </TabsContent>
            </div>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}
