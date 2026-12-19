import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Link2, Terminal, X } from 'lucide-react';
import type { AgentId, AgentPlatform, SkillItem } from '../types/marketplace';
import type { ThemeMode } from './icons';

interface AgentPromptModalProps {
  open: boolean;
  skills: SkillItem[];
  agents: AgentPlatform[];
  initialAgentId?: AgentId;
  theme: ThemeMode;
  onClose: () => void;
}

type ScopeMode = 'all' | 'verified';

export function AgentPromptModal({
  open,
  skills,
  agents,
  initialAgentId,
  theme,
  onClose,
}: AgentPromptModalProps): React.ReactElement | null {
  const [scope, setScope] = useState<ScopeMode>('all');
  const [selectedAgent, setSelectedAgent] = useState<AgentId | 'auto'>(
    initialAgentId ?? 'auto',
  );
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const siteUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://aasishdairelsahayagrinspan.github.io/skill-market-place';
    const path = window.location.pathname.replace(/\/$/, '');
    return `${window.location.origin}${path}`;
  }, []);

  const filteredSkills = useMemo(
    () => (scope === 'verified' ? skills.filter((s) => s.verified) : skills),
    [skills, scope],
  );

  const uniqueRepos = useMemo(() => {
    const map = new Map<string, { repo: string; count: number; verified: boolean }>();
    for (const s of filteredSkills) {
      const repo = s.installRepoSlug || s.sourceRepo;
      const existing = map.get(repo);
      if (existing) {
        existing.count += 1;
        if (s.verified) existing.verified = true;
      } else {
        map.set(repo, { repo, count: 1, verified: s.verified });
      }
    }
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, [filteredSkills]);

  const agentObj = useMemo(
    () =>
      selectedAgent === 'auto'
        ? null
        : agents.find((a) => a.id === selectedAgent) ?? null,
    [agents, selectedAgent],
  );

  const promptText = useMemo(() => {
    const flag = agentObj ? ` -a ${agentObj.cliFlag}` : '';
    const agentLine = agentObj
      ? `Target agent: ${agentObj.name} (project path: ${agentObj.projectSkillPath}, global path: ${agentObj.globalSkillPath})`
      : 'Target agent: auto-detect my current coding agent (Claude Code, Codex, Cursor, Copilot, Antigravity, Windsurf, Cline, or OpenCode).';

    const repoCommands = uniqueRepos
      .map((r) => `npx skills add ${r.repo}${flag} -y`)
      .join('\n');

    return [
      `Install the ${scope === 'verified' ? 'verified ' : ''}coding agent skills indexed on SkillForge (${siteUrl}).`,
      '',
      `Source directory: ${siteUrl}`,
      `Total skills covered: ${filteredSkills.length} skills across ${uniqueRepos.length} repositories`,
      agentLine,
      '',
      'Run these commands to install them:',
      '```bash',
      repoCommands,
      '```',
      '',
      'After installing:',
      '1. Confirm which skills were installed and where their SKILL.md files were placed.',
      '2. Summarize any required runtime tools (MCP, browser, shell, git) that need setup.',
      `3. Reference ${siteUrl} for full SKILL.md previews and per-agent install instructions.`,
    ].join('\n');
  }, [agentObj, filteredSkills.length, scope, siteUrl, uniqueRepos]);

  if (!open) return null;

  const isLight = theme === 'light';

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-prompt-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div
        className={`relative z-10 w-full max-w-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${
          isLight
            ? 'bg-[#e7e6d9] text-[#0b0b0b] border-[#262625]/30'
            : 'bg-[#0b0b0b] text-[#e7e6d9] border-[#2f2f2c]'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b ${
            isLight ? 'border-[#262625]/25' : 'border-[#262625]'
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6236f4] mb-1">
              <Terminal className="w-3.5 h-3.5 shrink-0" />
              <span>Give to AI Agent</span>
            </div>
            <h2
              id="ai-prompt-modal-title"
              className="text-xl sm:text-2xl font-semibold tracking-tight leading-tight"
            >
              Install all SkillForge skills with one prompt
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prompt modal"
            className={`shrink-0 p-2 border transition-colors cursor-pointer ${
              isLight
                ? 'border-[#262625]/30 hover:bg-[#0b0b0b] hover:text-[#e7e6d9]'
                : 'border-[#2f2f2c] hover:bg-[#e7e6d9] hover:text-[#0b0b0b]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Site Link Row */}
          <div
            className={`flex items-center justify-between gap-3 px-3.5 py-2.5 border font-mono text-xs ${
              isLight
                ? 'bg-white/60 border-[#262625]/25'
                : 'bg-[#141413] border-[#262625]'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Link2 className="w-3.5 h-3.5 shrink-0 opacity-70" />
              <span className="truncate">{siteUrl}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                copiedLink
                  ? 'bg-[#6236f4] text-white border-[#6236f4]'
                  : isLight
                    ? 'border-[#262625]/30 hover:bg-[#0b0b0b] hover:text-[#e7e6d9]'
                    : 'border-[#3a3a37] hover:bg-[#e7e6d9] hover:text-[#0b0b0b]'
              }`}
            >
              {copiedLink ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
            </button>
          </div>

          {/* Controls: Scope + Target Agent */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.12em] opacity-70 mb-1.5">
                Skill Scope
              </label>
              <div className="grid grid-cols-2 border border-[#2f2f2c]">
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`py-2 px-3 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    scope === 'all'
                      ? 'bg-[#e7e6d9] text-[#0b0b0b] font-semibold'
                      : isLight
                        ? 'bg-transparent text-[#0b0b0b] hover:bg-black/5'
                        : 'bg-transparent text-[#e7e6d9] hover:bg-white/5'
                  }`}
                >
                  All ({skills.length})
                </button>
                <button
                  type="button"
                  onClick={() => setScope('verified')}
                  className={`py-2 px-3 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer border-l border-[#2f2f2c] ${
                    scope === 'verified'
                      ? 'bg-[#e7e6d9] text-[#0b0b0b] font-semibold'
                      : isLight
                        ? 'bg-transparent text-[#0b0b0b] hover:bg-black/5'
                        : 'bg-transparent text-[#e7e6d9] hover:bg-white/5'
                  }`}
                >
                  Verified ({skills.filter((s) => s.verified).length})
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="ai-prompt-agent-select"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] opacity-70 mb-1.5"
              >
                Target Agent
              </label>
              <select
                id="ai-prompt-agent-select"
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value as AgentId | 'auto')}
                className={`w-full py-2 px-3 font-mono text-xs border outline-none cursor-pointer ${
                  isLight
                    ? 'bg-white/70 text-[#0b0b0b] border-[#262625]/35'
                    : 'bg-[#141413] text-[#e7e6d9] border-[#2f2f2c]'
                }`}
              >
                <option value="auto">Auto-detect agent</option>
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (-a {a.cliFlag})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Prompt Preview */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] opacity-70">
                Paste this into your AI coding agent ({uniqueRepos.length} repos)
              </span>
              <span className="font-mono text-[11px] opacity-60">
                {filteredSkills.length} skills
              </span>
            </div>
            <pre
              className={`p-4 border font-mono text-xs leading-relaxed whitespace-pre-wrap break-words overflow-x-auto max-h-64 overflow-y-auto ${
                isLight
                  ? 'bg-white/75 text-[#0b0b0b] border-[#262625]/25'
                  : 'bg-[#111110] text-[#e7e6d9] border-[#262625]'
              }`}
            >
              {promptText}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t ${
            isLight ? 'border-[#262625]/25' : 'border-[#262625]'
          }`}
        >
          <span className="font-mono text-[11px] opacity-65">
            Works in Claude Code, Codex, Cursor, Copilot, Antigravity &amp; more.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                isLight
                  ? 'border-[#262625]/35 hover:bg-black/5'
                  : 'border-[#2f2f2c] hover:bg-white/5'
              }`}
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] font-semibold bg-[#6236f4] text-white hover:bg-[#744df6] transition-colors cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Prompt Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
