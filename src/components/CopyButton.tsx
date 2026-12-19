import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { copyTextToClipboard } from '../utils/marketplaceHelpers';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  size?: 'xs' | 'sm' | 'md';
  variant?: 'subtle' | 'primary' | 'ghost';
  ariaLabel?: string;
  onCopied?: () => void;
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  className = '',
  size = 'sm',
  variant = 'subtle',
  ariaLabel,
  onCopied,
}: CopyButtonProps): React.ReactElement {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      onCopied?.();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    }
  };

  const sizeClasses =
    size === 'xs'
      ? 'px-2 py-1 text-[11px] gap-1 rounded-none'
      : size === 'sm'
        ? 'px-2.5 py-1.5 text-xs gap-1.5 rounded-none'
        : 'px-3.5 py-2 text-xs gap-1.5 rounded-none';

  const variantClasses = copied
    ? 'bg-[var(--verified-soft)] text-[var(--verified)] border border-[var(--verified-border)]'
    : variant === 'primary'
      ? 'sf-btn-primary'
      : variant === 'ghost'
        ? 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-well)] border border-transparent'
        : 'sf-btn-secondary';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel ?? label}
      className={`inline-flex items-center justify-center font-medium transition-all cursor-pointer shrink-0 ${sizeClasses} ${variantClasses} ${className}`}
    >
      {copied ? (
        <>
          <Check size={size === 'xs' ? 12 : 13} className="shrink-0" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy size={size === 'xs' ? 12 : 13} className="shrink-0" />
          {label ? <span>{label}</span> : null}
        </>
      )}
    </button>
  );
}

interface CommandCopyBoxProps {
  command: string;
  label?: string;
  sublabel?: string;
  showPrompt?: boolean;
  multiline?: boolean;
  copyLabel?: string;
}

export function CommandCopyBox({
  command,
  label,
  sublabel,
  showPrompt = true,
  multiline = false,
  copyLabel = 'Copy',
}: CommandCopyBoxProps): React.ReactElement {
  return (
    <div className="sf-terminal overflow-hidden">
      {(label || sublabel) && (
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-[#262625] bg-[#141413]">
          <div className="flex items-center gap-1.5 min-w-0">
            <Terminal size={12} className="text-[#a58cff] shrink-0" />
            {label && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e7e6d9] truncate">
                {label}
              </span>
            )}
            {sublabel && (
              <span className="text-[11px] font-mono text-[#92928a] truncate">
                {sublabel}
              </span>
            )}
          </div>
          <CopyButton text={command} label={copyLabel} size="xs" className="text-[#e7e6d9] border-[#5e5e57]" />
        </div>
      )}
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="flex items-start gap-2 min-w-0 flex-1 overflow-x-auto">
          {showPrompt && !multiline && (
            <span
              className="font-mono text-xs text-[#6236f4] select-none shrink-0 mt-0.5"
              aria-hidden="true"
            >
              $
            </span>
          )}
          {multiline ? (
            <pre className="font-mono text-xs leading-relaxed text-[#e7e6d9] whitespace-pre overflow-x-auto m-0 w-full">
              {command}
            </pre>
          ) : (
            <code className="font-mono text-xs text-[#e7e6d9] whitespace-nowrap">
              {command}
            </code>
          )}
        </div>
        {!label && !sublabel && (
          <CopyButton text={command} label={copyLabel} size="xs" className="text-[#e7e6d9] border-[#5e5e57]" />
        )}
      </div>
    </div>
  );
}
