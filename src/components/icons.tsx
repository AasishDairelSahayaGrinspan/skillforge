import React from 'react';
import {
  Blocks,
  CloudCog,
  Compass,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layout,
  Network,
  Plug,
  Radar,
  SearchCode,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import type {
  AgentId,
  AgentPlatform,
  ToolCapability,
  ToolCapabilityId,
} from '../types/marketplace';

export type ThemeMode = 'dark' | 'light';

export type AppViewId = 'home' | 'explore' | 'agents-tools' | 'registries-access' | 'studio';

interface IconProps {
  className?: string;
  size?: number;
}

export function CategoryIcon({
  iconName,
  className = '',
  size = 15,
}: IconProps & { iconName: string }): React.ReactElement {
  switch (iconName) {
    case 'Layout':
      return <Layout size={size} className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck size={size} className={className} />;
    case 'Blocks':
      return <Blocks size={size} className={className} />;
    case 'Compass':
      return <Compass size={size} className={className} />;
    case 'Database':
      return <Database size={size} className={className} />;
    case 'CloudCog':
      return <CloudCog size={size} className={className} />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet size={size} className={className} />;
    case 'Workflow':
      return <Workflow size={size} className={className} />;
    default:
      return <Sparkles size={size} className={className} />;
  }
}

export function ToolIcon({
  toolId,
  className = '',
  size = 14,
}: IconProps & { toolId: ToolCapabilityId }): React.ReactElement {
  switch (toolId) {
    case 'bash-shell':
      return <Terminal size={size} className={className} />;
    case 'file-read-edit':
      return <FileCode2 size={size} className={className} />;
    case 'code-search':
      return <SearchCode size={size} className={className} />;
    case 'browser-playwright':
      return <Globe size={size} className={className} />;
    case 'mcp-client':
      return <Plug size={size} className={className} />;
    case 'web-search-fetch':
      return <Radar size={size} className={className} />;
    case 'git-vcs':
      return <GitBranch size={size} className={className} />;
    case 'subagents':
      return <Network size={size} className={className} />;
  }
}

export function getToolTagClass(category?: ToolCapability['category']): string {
  switch (category) {
    case 'Core Runtime':
      return 'sf-tag-violet';
    case 'External & Web':
      return 'sf-tag-cyan';
    case 'Orchestration':
      return 'sf-tag-amber';
    default:
      return 'sf-tag-violet';
  }
}

export function getAgentDisplayColor(
  agent: AgentPlatform,
  theme: ThemeMode,
): string {
  if (agent.accentColor.toLowerCase() === '#000000' && theme === 'dark') {
    return '#e2e8f0';
  }
  return agent.accentColor;
}

export function AgentLogo({
  agentId,
  size = 16,
  className = '',
  style,
}: {
  agentId: AgentId;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}): React.ReactElement {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className: `shrink-0 ${className}`,
    style,
    'aria-hidden': true as const,
  };

  switch (agentId) {
    case 'claude-code':
      return (
        <svg {...shared} fill="currentColor">
          <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.273-1.355-2.446-1.445-2.489-.643-1.032-.17-.619a2.95 2.95 0 0 1-.103-.722L7.837.13l.462-.149 1.113.149.468.404.692 1.584 1.12 2.49 1.737 3.386.51 1.008.273.935.103.285h.182v-.164l.146-1.946.273-2.418.267-3.122.091-.88.437-1.057.868-.571.68.328.559.796-.079.522-.328 2.131-.644 3.344-.419 2.237h.243l.279-.279 1.126-1.494 1.89-2.369.831-.935.972-1.032.625-.492h1.18l.869 1.294-.389 1.336-1.215 1.542-1.008 1.306-1.445 1.946-.905 1.56.085.128.219-.024 3.326-.71 1.797-.328 2.143-.365.972.45.103.461-.383.947-2.297.571-2.697.541-4.017.948-.049.036.061.073 1.803.17.772.043h1.89l3.52.261.923.608.552.747-.091.57-1.415.723-1.908-.455-4.455-1.058-1.529-.382h-.213v.128l1.275 1.244 2.34 2.114 2.927 2.721.146.674-.376.535-.395-.055-2.577-1.939-.996-.874-2.254-1.895h-.146v.194l.522.765 2.752 4.132.14.638-.194.413-.705.249-.772-.146-1.591-2.235-1.646-2.521-1.324-2.248-.164.091-.789 8.46-.365.437-.844.328-.705-.535-.376-.868.376-1.725.456-2.254.37-1.798.334-2.224.2-.741-.012-.049-.164.018-1.676 2.297-2.552 3.446-2.018 2.162-.486.195-.844-.438.079-.771.474-.699 2.813-3.578 1.694-2.212 1.094-1.275-.012-.182h-.061l-7.469 4.855-1.33.17-.571-.535.073-.893.273-.285 2.254-1.549z" />
        </svg>
      );
    case 'openai-codex':
      return (
        <svg {...shared} fill="currentColor">
          <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.47 4.47 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.75a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L3.99 14a4.5 4.5 0 0 1-1.65-6.1zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.66zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
        </svg>
      );
    case 'github-copilot':
      return (
        <svg {...shared} fill="currentColor">
          <path d="M12 3.5c-3.9 0-7 2.2-7.5 6.4-.8.2-1.5 1-1.5 2.1v2.2c0 1.2.8 2 1.8 2.1.9 2.4 3.5 3.7 7.2 3.7s6.3-1.3 7.2-3.7c1-.1 1.8-.9 1.8-2.1V12c0-1.1-.7-1.9-1.5-2.1C19 5.7 15.9 3.5 12 3.5zm-4.2 7.2c1.2 0 2 .9 2 2.2v1.8c0 1.3-.8 2.2-2 2.2s-2-.9-2-2.2v-1.8c0-1.3.8-2.2 2-2.2zm8.4 0c1.2 0 2 .9 2 2.2v1.8c0 1.3-.8 2.2-2 2.2s-2-.9-2-2.2v-1.8c0-1.3.8-2.2 2-2.2zm-8.4 1.6a.9.9 0 0 0-.9.9v1.2a.9.9 0 0 0 1.8 0v-1.2a.9.9 0 0 0-.9-.9zm8.4 0a.9.9 0 0 0-.9.9v1.2a.9.9 0 0 0 1.8 0v-1.2a.9.9 0 0 0-.9-.9z" />
        </svg>
      );
    case 'cursor':
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M12 2v10l9-5M12 12L3 7M12 12v10" opacity=".45" />
          <polygon points="18.5 7.5 10.5 12 14.5 18.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19L12 4l8 15" />
          <path d="M7.5 14.5c2.5-1.5 6.5-1.5 9 0" />
        </svg>
      );
    case 'windsurf':
      return (
        <svg {...shared} fill="currentColor">
          <path d="M3 18c4-1 7-6 9-12 1 5 3 8 7 10-4 1-7-1-9-4-1 3-3 5-7 6z" />
        </svg>
      );
    case 'cline':
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <circle cx="9.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r="1.4" fill="currentColor" stroke="none" />
          <path d="M12 6V3" />
        </svg>
      );
    case 'opencode':
      return (
        <svg {...shared} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
          <path d="M7.5 9.5L10.5 12l-3 2.5M12.5 14.5h4" />
        </svg>
      );
  }
}
