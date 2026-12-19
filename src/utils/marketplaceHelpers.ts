import type { AgentPlatform, AgentId, SkillCategoryId, SkillItem, ToolCapabilityId } from '../types/marketplace';

export interface FilterOptions { query: string; agentId: AgentId | 'all'; categoryId: SkillCategoryId | 'all'; toolId: ToolCapabilityId | 'all'; verifiedOnly: boolean; sortBy: 'featured' | 'alphabetical' | 'agents-count'; }

export function filterAndSortSkills(skills: SkillItem[], filters: FilterOptions): SkillItem[] {
  const query = filters.query.trim().toLocaleLowerCase();
  return skills.filter((skill) => {
    const matchesQuery = !query || [skill.name, skill.slug, skill.tagline, skill.description, skill.author, skill.sourceRepo, skill.registryName, ...skill.tags].some((value) => value.toLocaleLowerCase().includes(query));
    return matchesQuery && (filters.agentId === 'all' || skill.compatibleAgents.includes(filters.agentId)) && (filters.categoryId === 'all' || skill.category === filters.categoryId) && (filters.toolId === 'all' || skill.requiredTools.includes(filters.toolId)) && (!filters.verifiedOnly || skill.verified);
  }).sort((a, b) => {
    if (filters.sortBy === 'featured' && Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
    if (filters.sortBy === 'agents-count' && a.compatibleAgents.length !== b.compatibleAgents.length) return b.compatibleAgents.length - a.compatibleAgents.length;
    return a.name.localeCompare(b.name);
  });
}

export function buildInstallCommands(skill: SkillItem, agent: AgentPlatform): { npxSkills: string; agsCli: string; projectPath: string; globalPath: string; manualShell: string } {
  const projectPath = agent.projectSkillPath.replace('<skill-name>', skill.slug);
  const globalPath = agent.globalSkillPath.replace('<skill-name>', skill.slug);
  return { npxSkills: `npx skills add ${skill.installRepoSlug} --skill ${skill.slug} -a ${agent.cliFlag}`, agsCli: `npx @agentskill.sh/cli install ${skill.slug}`, projectPath, globalPath, manualShell: `mkdir -p "$(dirname '${projectPath}')" && cat << 'EOF' > '${projectPath}'\n${skill.skillMdPreview}\nEOF` };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; } } catch { /* use fallback */ }
  const textarea = document.createElement('textarea');
  textarea.value = text; textarea.setAttribute('readonly', ''); textarea.style.position = 'fixed'; textarea.style.opacity = '0';
  document.body.appendChild(textarea); textarea.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { copied = false; }
  textarea.remove(); return copied;
}

export function downloadTextFile(filename: string, content: string): void {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename; anchor.style.display = 'none';
  document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
}
