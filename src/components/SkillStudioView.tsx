import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileCode2,
  Hammer,
  Plus,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
} from 'lucide-react';
import type {
  AgentId,
  AgentPlatform,
  ToolCapability,
} from '../types/marketplace';
import { downloadTextFile } from '../utils/marketplaceHelpers';
import {
  type CustomSkillDraft,
  generateSetupCommand,
  generateSkillMarkdown,
  slugifySkillName,
} from '../utils/skillGenerator';
import { CopyButton } from './CopyButton';
import { STUDIO_BANNER_IMAGE } from '../lib/mediaAssets';
import {
  getAgentDisplayColor,
  getToolTagClass,
  type ThemeMode,
  ToolIcon,
} from './icons';

interface SkillStudioViewProps {
  agents: AgentPlatform[];
  tools: ToolCapability[];
  targetAgent: AgentPlatform;
  theme: ThemeMode;
}

interface StudioPreset {
  id: string;
  label: string;
  name: string;
  description: string;
  whenToUse: string;
  requiredTools: string[];
  steps: string[];
}

const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: 'release-preflight',
    label: 'Release Preflight Verifier',
    name: 'Release Preflight Verifier',
    description:
      'Run typechecks, unit suites, migration dry-runs, and bundle audits before tagging a production release. Use when preparing release branches or verifying pre-deploy readiness.',
    whenToUse:
      '- Preparing a release PR or tagging a production deployment.\n- Verifying zero breaking schema, type, or build regressions across workspaces.',
    requiredTools: ['Bash & Shell', 'File Read & Edit', 'Code Search', 'Git & Version Control'],
    steps: [
      'Inspect package.json scripts, lockfiles, and recent git commits since the last release tag.',
      'Execute typecheck, linter, and unit test commands, capturing any failing diagnostics verbatim.',
      'Verify production build output and check for unexpected bundle size regressions or missing env vars.',
      'Return a structured Go / No-Go release checklist with concrete file references.',
    ],
  },
  {
    id: 'ui-flow-verifier',
    label: 'Browser UI Flow Audit',
    name: 'Playwright Flow Verifier',
    description:
      'Verify interactive web flows in a real browser, inspect accessibility locators, and capture evidence screenshots. Use when validating UI changes or reproducing frontend bugs.',
    whenToUse:
      '- After modifying forms, modals, navigation, or stateful client components.\n- Reproducing a reported visual or interaction regression.',
    requiredTools: ['Browser & Playwright', 'Bash & Shell', 'File Read & Edit'],
    steps: [
      'Locate the running dev server or start it from package.json and wait until ready.',
      'Navigate to the target route and inspect semantic roles, labels, and console output.',
      'Exercise happy-path and error-state interactions at desktop and mobile viewports.',
      'Summarize pass/fail outcomes and encode a regression test if requested.',
    ],
  },
  {
    id: 'blank',
    label: 'Blank Template',
    name: 'Custom Team Workflow',
    description:
      'Standardize a repeatable engineering workflow with clear activation rules, tool usage, and verification steps.',
    whenToUse:
      '- When a developer asks to run this team workflow or review related changes.',
    requiredTools: ['File Read & Edit', 'Code Search'],
    steps: [
      'Inspect the relevant files and existing conventions in the repository.',
      'Apply the requested changes incrementally and verify with project checks.',
    ],
  },
];

export function SkillStudioView({
  agents,
  tools,
  targetAgent,
  theme,
}: SkillStudioViewProps): React.ReactElement {
  const [studioAgentId, setStudioAgentId] = useState<AgentId>(targetAgent.id);
  const [scope, setScope] = useState<'project' | 'global'>('project');
  const [customSlugLocked, setCustomSlugLocked] = useState(false);
  const [customPathEdited, setCustomPathEdited] = useState(false);

  const initialPreset = STUDIO_PRESETS[0];

  const [name, setName] = useState(initialPreset.name);
  const [slug, setSlug] = useState(() => slugifySkillName(initialPreset.name));
  const [description, setDescription] = useState(initialPreset.description);
  const [whenToUse, setWhenToUse] = useState(initialPreset.whenToUse);
  const [requiredTools, setRequiredTools] = useState<string[]>(
    initialPreset.requiredTools,
  );
  const [steps, setSteps] = useState<string[]>(initialPreset.steps);
  const [targetSkillPath, setTargetSkillPath] = useState(
    targetAgent.projectSkillPath,
  );

  const prevTargetAgentIdRef = React.useRef<AgentId>(targetAgent.id);

  // Sync studio agent only when global header Target Agent actually changes
  useEffect(() => {
    if (prevTargetAgentIdRef.current !== targetAgent.id) {
      prevTargetAgentIdRef.current = targetAgent.id;
      setStudioAgentId(targetAgent.id);
      if (!customPathEdited) {
        setTargetSkillPath(
          scope === 'project'
            ? targetAgent.projectSkillPath
            : targetAgent.globalSkillPath,
        );
      }
    }
  }, [targetAgent, scope, customPathEdited]);

  const selectedAgent =
    agents.find((a) => a.id === studioAgentId) ?? targetAgent;

  const handleNameChange = (nextName: string) => {
    setName(nextName);
    if (!customSlugLocked) {
      setSlug(slugifySkillName(nextName));
    }
  };

  const handleSelectAgent = (nextAgentId: AgentId) => {
    setStudioAgentId(nextAgentId);
    const agentObj = agents.find((a) => a.id === nextAgentId) ?? targetAgent;
    setCustomPathEdited(false);
    setTargetSkillPath(
      scope === 'project' ? agentObj.projectSkillPath : agentObj.globalSkillPath,
    );
  };

  const handleSelectScope = (nextScope: 'project' | 'global') => {
    setScope(nextScope);
    setCustomPathEdited(false);
    setTargetSkillPath(
      nextScope === 'project'
        ? selectedAgent.projectSkillPath
        : selectedAgent.globalSkillPath,
    );
  };

  const applyPreset = (preset: StudioPreset) => {
    setName(preset.name);
    setSlug(slugifySkillName(preset.name));
    setCustomSlugLocked(false);
    setDescription(preset.description);
    setWhenToUse(preset.whenToUse);
    setRequiredTools(preset.requiredTools);
    setSteps(preset.steps);
    setCustomPathEdited(false);
    setTargetSkillPath(
      scope === 'project'
        ? selectedAgent.projectSkillPath
        : selectedAgent.globalSkillPath,
    );
  };

  const toggleTool = (toolLabel: string) => {
    setRequiredTools((prev) =>
      prev.includes(toolLabel)
        ? prev.filter((item) => item !== toolLabel)
        : [...prev, toolLabel],
    );
  };

  const updateStep = (index: number, value: string) => {
    setSteps((prev) => prev.map((s, i) => (i === index ? value : s)));
  };

  const addStep = () => {
    setSteps((prev) => [...prev, '']);
  };

  const removeStep = (index: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= steps.length) return;
    setSteps((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, removed);
      return copy;
    });
  };

  const effectiveSlug = slug || slugifySkillName(name) || 'custom-skill';

  const draft: CustomSkillDraft = useMemo(
    () => ({
      name,
      slug: effectiveSlug,
      description,
      whenToUse,
      requiredTools,
      steps: steps.map((s) => s.trim()).filter(Boolean),
      targetSkillPath,
    }),
    [
      name,
      effectiveSlug,
      description,
      whenToUse,
      requiredTools,
      steps,
      targetSkillPath,
    ],
  );

  const generatedMarkdown = useMemo(
    () => generateSkillMarkdown(draft),
    [draft],
  );

  const generatedSetupScript = useMemo(
    () => generateSetupCommand(draft),
    [draft],
  );

  const resolvedFinalPath = targetSkillPath.replace(
    '<skill-name>',
    effectiveSlug,
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Lambda Architectural Studio Banner */}
      <div className="relative overflow-hidden border border-[var(--border-subtle)] bg-[#0b0b0b]">
        <img
          src={STUDIO_BANNER_IMAGE}
          alt=""
          className="pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover object-right opacity-45 mix-blend-luminosity"
        />
        <div
          className="relative z-10 p-7 sm:p-11 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          style={{
            background:
              'linear-gradient(90deg, rgba(11,11,11,0.96) 0%, rgba(11,11,11,0.8) 55%, rgba(11,11,11,0.3) 100%)',
          }}
        >
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#a58cff]">
              003 / Skill Studio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#e7e6d9] leading-tight">
              Author portable agent skills
            </h2>
            <p className="font-mono text-sm text-[#b0afa6] leading-relaxed">
              Compose a spec-compliant <code className="text-[#e7e6d9]">SKILL.md</code> with YAML frontmatter, activation triggers, required runtime tools, and ordered steps—then scaffold it straight into your repository or global config.
            </p>
          </div>

          {/* Starter Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {STUDIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-1.5 border border-[#5e5e57] bg-[#0b0b0b] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#e7e6d9] hover:bg-[#e7e6d9] hover:text-[#0b0b0b] hover:border-[#e7e6d9] transition-colors cursor-pointer"
              >
                <Sparkles size={11} />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Split Workbench: Left Form (6 cols) / Right Live Preview (6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PANE: INTERACTIVE BUILDER FORM */}
        <div className="lg:col-span-6 sf-card p-5 sm:p-6 space-y-5">
          {/* 1. Target Agent & Scope */}
          <div className="space-y-3 pb-4 border-b border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <label className="text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
                1. Target Agent &amp; Installation Scope
              </label>

              <div
                role="group"
                aria-label="Installation scope"
                className="inline-flex rounded-lg p-0.5 bg-[var(--bg-well)] border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => handleSelectScope('project')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    scope === 'project'
                      ? 'bg-[var(--brand)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Project
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectScope('global')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    scope === 'global'
                      ? 'bg-[var(--brand)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Global
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {agents.map((agent) => {
                const isSelected = agent.id === selectedAgent.id;
                const dotColor = getAgentDisplayColor(agent, theme);
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => handleSelectAgent(agent.id)}
                    className={`px-2.5 py-2 rounded-lg text-left text-xs transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[var(--brand-soft)] border-[var(--brand)] font-semibold text-[var(--text-primary)]'
                        : 'bg-[var(--bg-well)] hover:bg-[var(--bg-well-hover)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: dotColor }}
                      />
                      <span className="truncate">{agent.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="studio-target-path"
                  className="text-[11px] font-mono text-[var(--text-muted)]"
                >
                  Target Skill Path Pattern (<code className="font-mono">&lt;skill-name&gt;</code> replaced by slug)
                </label>
                {customPathEdited && (
                  <button
                    type="button"
                    onClick={() => handleSelectScope(scope)}
                    className="text-[11px] text-[var(--brand)] hover:underline cursor-pointer"
                  >
                    Reset path
                  </button>
                )}
              </div>
              <input
                id="studio-target-path"
                type="text"
                value={targetSkillPath}
                onChange={(e) => {
                  setCustomPathEdited(true);
                  setTargetSkillPath(e.target.value);
                }}
                className="sf-input px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>

          {/* 2. Skill Name & Auto-Updating Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label
                htmlFor="studio-skill-name"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]"
              >
                2. Skill Name
              </label>
              <input
                id="studio-skill-name"
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Postgres Migration Reviewer"
                className="sf-input px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="studio-skill-slug"
                  className="block text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Directory Slug
                </label>
                {customSlugLocked && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomSlugLocked(false);
                      setSlug(slugifySkillName(name));
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--brand)] hover:underline cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    <span>Auto-sync</span>
                  </button>
                )}
              </div>
              <input
                id="studio-skill-slug"
                type="text"
                value={slug}
                onChange={(e) => {
                  setCustomSlugLocked(true);
                  setSlug(slugifySkillName(e.target.value));
                }}
                placeholder="postgres-migration-reviewer"
                className="sf-input px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>

          {/* 3. Frontmatter Description */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="studio-description"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]"
              >
                3. Frontmatter Description (Discovery Signal)
              </label>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {description.trim().length} chars
              </span>
            </div>
            <textarea
              id="studio-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="State both what this skill does and when the coding agent should load it..."
              className="sf-input px-3 py-2 text-xs sm:text-sm leading-relaxed"
            />
          </div>

          {/* 4. When to Activate */}
          <div className="space-y-1.5">
            <label
              htmlFor="studio-when-to-use"
              className="block text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]"
            >
              4. When to Activate
            </label>
            <textarea
              id="studio-when-to-use"
              rows={3}
              value={whenToUse}
              onChange={(e) => setWhenToUse(e.target.value)}
              placeholder="- Trigger condition or user request pattern..."
              className="sf-input px-3 py-2 text-xs sm:text-sm font-mono leading-relaxed"
            />
          </div>

          {/* 5. Required Tools Checkboxes */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
                5. Required Agent Tools ({requiredTools.length} selected)
              </span>
              {requiredTools.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRequiredTools([])}
                  className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Clear tools
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {tools.map((tool) => {
                const checked = requiredTools.includes(tool.name);
                return (
                  <label
                    key={tool.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      checked
                        ? 'bg-[var(--brand-soft)] border-[var(--brand-border)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-well)] hover:bg-[var(--bg-well-hover)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTool(tool.name)}
                        className="accent-[var(--brand)] rounded cursor-pointer"
                      />
                      <ToolIcon toolId={tool.id} size={13} />
                      <span className="font-medium truncate">{tool.name}</span>
                    </div>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[9px] font-mono shrink-0 ${getToolTagClass(
                        tool.category,
                      )}`}
                    >
                      {tool.shortLabel}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 6. Dynamic Step-by-Step Procedure Rows */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-[var(--text-primary)]">
                6. Step-by-Step Procedure ({steps.length})
              </span>
              <button
                type="button"
                onClick={addStep}
                className="sf-btn-secondary px-2.5 py-1 text-xs"
              >
                <Plus size={13} className="text-[var(--brand)]" />
                <span>Add Step</span>
              </button>
            </div>

            <div className="space-y-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 sf-well p-2"
                >
                  <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-[var(--bg-card)] text-[var(--brand)] border border-[var(--border-subtle)] shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <textarea
                    rows={2}
                    value={step}
                    onChange={(e) => updateStep(index, e.target.value)}
                    placeholder={`Describe step ${index + 1}...`}
                    aria-label={`Procedure step ${index + 1}`}
                    className="sf-input px-2.5 py-1.5 text-xs leading-relaxed flex-1"
                  />
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveStep(index, -1)}
                      disabled={index === 0}
                      aria-label={`Move step ${index + 1} up`}
                      className="p-1 rounded bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveStep(index, 1)}
                      disabled={index === steps.length - 1}
                      aria-label={`Move step ${index + 1} down`}
                      className="p-1 rounded bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowDown size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeStep(index)}
                      disabled={steps.length <= 1}
                      aria-label={`Remove step ${index + 1}`}
                      className="p-1 rounded bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--brand)] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANE: LIVE SKILL.MD & SETUP COMMAND PREVIEW */}
        <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-20">
          {/* Pane 1: Generated SKILL.md */}
          <div className="sf-card overflow-hidden">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                <FileCode2 size={16} className="text-[var(--brand)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-display font-bold text-[var(--text-primary)]">
                    Live Generated <code className="font-mono">SKILL.md</code>
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                    {resolvedFinalPath}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CopyButton
                  text={generatedMarkdown}
                  label="Copy SKILL.md"
                  copiedLabel="Copied!"
                  size="sm"
                />
                <button
                  type="button"
                  onClick={() => downloadTextFile('SKILL.md', generatedMarkdown)}
                  className="sf-btn-primary px-3 py-1.5 text-xs"
                >
                  <Download size={13} />
                  <span>Download SKILL.md</span>
                </button>
              </div>
            </div>

            <div className="bg-[var(--bg-terminal)] p-4 sm:p-5 max-h-[430px] overflow-y-auto">
              <pre className="font-mono text-xs leading-relaxed text-[#e7e6d9] whitespace-pre-wrap break-words m-0">
                {generatedMarkdown}
              </pre>
            </div>
          </div>

          {/* Pane 2: Ready-to-Run Shell Setup Script */}
          <div className="sf-card overflow-hidden">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                <Terminal size={16} className="text-[var(--cyan)] shrink-0" />
                <div>
                  <div className="text-xs font-display font-bold text-[var(--text-primary)]">
                    Ready-to-Run Terminal Setup Script
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Creates directory &amp; writes <code className="font-mono">{resolvedFinalPath}</code> for {selectedAgent.name}
                  </div>
                </div>
              </div>

              <CopyButton
                text={generatedSetupScript}
                label="Copy Setup Script"
                copiedLabel="Copied Script!"
                size="sm"
              />
            </div>

            <div className="bg-[var(--bg-terminal)] p-4 sm:p-5 max-h-[260px] overflow-y-auto">
              <pre className="font-mono text-xs leading-relaxed text-[#e7e6d9] whitespace-pre overflow-x-auto m-0">
                {generatedSetupScript}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
