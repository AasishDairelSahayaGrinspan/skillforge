import React, { useMemo } from 'react';
import { NavContext } from '../sections/shared/nav.jsx';
import '../sections/shared/wrappers.css';
import LambdaFooter from '../sections/footer/App.jsx';
import '../sections/footer/style.css';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export function Footer({ onNavigate }: FooterProps): React.ReactElement {
  const ctxValue = useMemo(() => ({ navigate: onNavigate }), [onNavigate]);

  return (
    <NavContext.Provider value={ctxValue}>
      <div className="footer-root mt-16 border-t border-[var(--border-subtle)]">
        <LambdaFooter />
      </div>
    </NavContext.Provider>
  );
}
