import { useEffect } from 'react';

// The original scene is a rendering asset, loaded into a live WebGL viewer.
function SecurityGraphic() {
  useEffect(() => { import('@splinetool/viewer'); }, []);
  return <div className="security-graphic" aria-label="Interactive orbit graphic">
    <spline-viewer url="https://assets.21st.dev/42nd/studio/0c117211583a3e5f126799a9db3c286b0b18ab45859fbf6e77cfa9cad0f2ced4/assets/mission_critical.splinecode" events-target="global" width="100%" height="100%" loading="eager" />
  </div>;
}

export default function App() {
  return <main>
    <section className="security-section" aria-labelledby="security-title">
      <div className="security-grid">
        <div className="security-copy">
          <h2 id="security-title">Verified by design. Portable by default.</h2>
          <div className="content">
            <p>Every skill follows the open AgentSkills spec, so nothing is locked to a single vendor. Check verified compatibility for each agent, see exact install paths, and keep your SKILL.md files in your own repository.</p>
            <a className="trust-button" href="https://agentskills.io" target="_blank" rel="noopener noreferrer" aria-label="Read the open skills spec (opens in a new tab)">Read the open spec</a>
          </div>
        </div>
        <SecurityGraphic />
      </div>
    </section>
  </main>;
}
