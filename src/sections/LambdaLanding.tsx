import React, { useMemo } from 'react';
import { NavContext } from './shared/nav.jsx';
import './shared/wrappers.css';
import { SKILLS_CATALOG } from '../data/skillsCatalog';

import AnnouncementAndNavigation from './announcement-and-navigation/App.jsx';
import './announcement-and-navigation/style.css';
import SupercomputersForTraining from './supercomputers-for-training/App.jsx';
import './supercomputers-for-training/style.css';
import BuiltForAiReadyFor from './built-for-ai-ready-for/App.jsx';
import './built-for-ai-ready-for/style.css';
import SupercomputersThatScale from './supercomputers-that-scale/App.jsx';
import './supercomputers-that-scale/style.css';
import SecureByDesign from './secure-by-design/App.jsx';
import './secure-by-design/style.css';
import TheEnginesOf from './the-engines-of/App.jsx';
import './the-engines-of/style.css';
import JoinTheRaceTo from './join-the-race-to/App.jsx';
import './join-the-race-to/style.css';
import Footer from './footer/App.jsx';
import './footer/style.css';

interface LambdaLandingProps {
  onNavigate: (target: string) => void;
}

export function LambdaLanding({
  onNavigate,
}: LambdaLandingProps): React.ReactElement {
  const ctxValue = useMemo(() => ({ navigate: onNavigate }), [onNavigate]);

  return (
    <NavContext.Provider value={ctxValue}>
      <div className="bg-[#0b0b0b] text-[#e7e6d9]">
        <div className="announcement-and-navigation-root">
          <AnnouncementAndNavigation />
        </div>
        <div className="supercomputers-for-training-root">
          <SupercomputersForTraining />
        </div>
        <div className="built-for-ai-ready-for-root">
          <BuiltForAiReadyFor />
        </div>
        <div className="supercomputers-that-scale-root">
          <SupercomputersThatScale />
        </div>
        <div className="secure-by-design-root">
          <SecureByDesign />
        </div>
        <div className="the-engines-of-root">
          <TheEnginesOf />
        </div>
        {/* Featured Skills Quick-Index Band */}
        <section className="border-b border-[#262625] bg-[#0b0b0b] py-20 px-4 sm:px-8">
          <div className="max-w-[1398px] mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#a58cff]">
                  // FEATURED INDEX · {SKILLS_CATALOG.length} SKILLS
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#e7e6d9]">
                  Ready-to-install agent skills
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('view:explore')}
                className="lambda-brace-link text-xs text-[#e7e6d9] cursor-pointer self-start md:self-auto"
              >
                Browse all {SKILLS_CATALOG.length} skills
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILLS_CATALOG.filter((s) => s.featured)
                .slice(0, 6)
                .map((skill, idx) => (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => onNavigate('view:explore')}
                    className="group min-w-0 w-full text-left border border-[#262625] bg-[#000000] p-6 flex flex-col justify-between gap-5 hover:border-[#e7e6d9] transition-colors cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-xs text-[#92928a]">
                        <span>{String(idx + 1).padStart(3, '0')}/</span>
                        <span className="text-[#4ade80] uppercase text-[10px]">
                          // {skill.registryName}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#e7e6d9] group-hover:text-white">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-xs leading-relaxed text-[#b0afa6] line-clamp-2">
                        {skill.tagline}
                      </p>
                    </div>
                    <div className="border border-[#262625] bg-[#0b0b0b] px-3 py-2 font-mono text-[11px] text-[#e7e6d9] truncate">
                      <span className="text-[#6236f4] mr-2">$</span>
                      npx skills add {skill.installRepoSlug} --skill {skill.slug}
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </section>
        <div className="join-the-race-to-root">
          <JoinTheRaceTo />
        </div>
        <div className="footer-root">
          <Footer />
        </div>
      </div>
    </NavContext.Provider>
  );
}
