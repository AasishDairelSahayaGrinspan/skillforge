import { createContext, useContext } from 'react';

/**
 * Bridges the captured Lambda sections to the host app's router.
 * `navigate(target)` receives strings such as "view:explore",
 * "agent:claude-code" or "tool:mcp-client"; the host decides what to do.
 * @type {import('react').Context<{ navigate: (to: string) => void }>}
 */
export const NavContext = createContext({ navigate: (_to) => {} });
export const useNav = () => useContext(NavContext);

/** Internal ("view:", "agent:", "tool:") or external link, rendered as an <a>. */
export function Go({ to, children, onClick, ...props }) {
  const { navigate } = useNav();
  if (/^https?:/.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" onClick={onClick} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={'#/' + to.replace(':', '/')}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
