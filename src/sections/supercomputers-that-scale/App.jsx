import { Go } from '../shared/nav.jsx';
import { SKILLS_CATALOG } from '../../data/skillsCatalog';
import { AGENT_PLATFORMS, TOOL_CAPABILITIES, SKILL_REGISTRIES } from '../../data/agentsAndRegistries';

const products = [
  { number: '01', title: 'Skills', to: 'view:explore', description: `${SKILLS_CATALOG.length} curated, installable SKILL.md packages across frontend, testing, MCP, DevOps, docs and more.` },
  { number: '02', title: 'Agents & Tools', to: 'view:agents-tools', description: `${AGENT_PLATFORMS.length} coding agents and ${TOOL_CAPABILITIES.length} runtime capabilities, compared side by side.` },
  { number: '03', title: 'Registries', to: 'view:registries-access', description: `${SKILL_REGISTRIES.length} open registries to discover, install and publish skills.` }
];

export default function App() {
  return <main>
    <section className="ambition" aria-labelledby="ambition-title">
      <div className="container">
        <div className="title-block">
          <h2 id="ambition-title">Skills that scale with ambition</h2>
          <div className="intro"><p>From one skill to hundreds — a catalogue that keeps pace.</p></div>
        </div>
        <div className="products-scene">
          <div className="pixel-background" aria-hidden="true">
            <div><img src="https://assets.21st.dev/42nd/studio/b251b98700da80098b2ffd1563911d8787252594e41a2b695e537bca55749306/assets/pixels-1.svg" alt="" /></div>
            <div><img src="https://assets.21st.dev/42nd/studio/b251b98700da80098b2ffd1563911d8787252594e41a2b695e537bca55749306/assets/pixels-2.svg" alt="" /></div>
            <div><img src="https://assets.21st.dev/42nd/studio/b251b98700da80098b2ffd1563911d8787252594e41a2b695e537bca55749306/assets/pixels-3.svg" alt="" /></div>
          </div>
          <div className="products">
            {products.map(product => <Go className="product" key={product.number} to={product.to} aria-label={product.title}>
              <p className="number" aria-hidden="true">{product.number}</p>
              <h3>{product.title}</h3>
              <p className="description">{product.description}</p>
            </Go>)}
          </div>
        </div>
      </div>
    </section>
  </main>;
}
