export interface CustomSkillDraft { name: string; slug: string; description: string; whenToUse: string; requiredTools: string[]; steps: string[]; targetSkillPath: string; }

export function slugifySkillName(input: string): string {
  return input.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-');
}

function quoteYaml(value: string): string { return JSON.stringify(value); }

export function generateSkillMarkdown(draft: CustomSkillDraft): string {
  const name = draft.name.trim() || 'Untitled Skill';
  const description = draft.description.trim() || 'A custom coding agent skill.';
  const tools = draft.requiredTools.length ? draft.requiredTools.map((tool) => `- ${tool}`).join('\n') : '- No special tools required';
  const steps = draft.steps.map((step, index) => `${index + 1}. ${step}`).join('\n') || '1. Review the task and complete the requested work.';
  return `---\nname: ${quoteYaml(name)}\ndescription: ${quoteYaml(description)}\n---\n\n# ${name}\n\n## When to Activate\n\n${draft.whenToUse.trim() || description}\n\n## Required Agent Tools\n\n${tools}\n\n## Step-by-Step Procedure\n\n${steps}\n`;
}

export function generateSetupCommand(draft: CustomSkillDraft): string {
  const slug = draft.slug || slugifySkillName(draft.name) || 'custom-skill';
  const targetPath = draft.targetSkillPath.replace('<skill-name>', slug);
  return `mkdir -p "$(dirname '${targetPath}')" && cat << 'EOF' > '${targetPath}'\n${generateSkillMarkdown(draft)}EOF`;
}
