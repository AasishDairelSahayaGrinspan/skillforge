import {useEffect,useRef} from 'react';
import {Go} from '../shared/nav.jsx';

function LightField(){
 const host=useRef(null);
 useEffect(()=>{
  let disposed=false,scene;
  async function start(){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   if(!window.UnicornStudio)await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://assets.21st.dev/42nd/studio/a5130ac360bad7273a3f6c0123b0099b0fdfd524f0ef4740fd88ca1df612c021/assets/unicornStudio.umd.js';script.onload=resolve;script.onerror=reject;document.head.appendChild(script)});
   const data=await fetch('https://assets.21st.dev/42nd/studio/a5130ac360bad7273a3f6c0123b0099b0fdfd524f0ef4740fd88ca1df612c021/assets/superintelligence.json').then(r=>r.json());
   if(disposed)return;
   const input=document.createElement('script');input.type='application/json';input.id='light-field-data';input.textContent=JSON.stringify(data);host.current.appendChild(input);
   scene=await window.UnicornStudio.addScene({element:host.current,filePath:'light-field-data',dpi:1.5,scale:1,fps:60,interactivity:{mouse:{disabled:false,disableMobile:false}}});
   if(disposed)scene.destroy();
  }
  start().catch(console.error);
  return()=>{disposed=true;scene?.destroy()};
 },[]);
 return <div className="light-field" aria-hidden="true"><div className="scene" ref={host}/></div>
}
const cards=[
 {title:<>One skill.<br/>Every agent.</>,copy:'Portable SKILL.md packages that install across Claude Code, Codex, Copilot, Cursor, Antigravity and more.',to:'view:explore'},
 {title:<>Your agent.<br/>Your tools.</>,copy:'Verified runtime capabilities — shell, browser, MCP, git and code search — mapped for every coding agent.',to:'view:agents-tools'},
 {title:<>Registries and<br/>open standards.</>,copy:'Find skills across Skills.sh, AgentSkills.io and official repos, with install paths for each agent.',to:'view:registries-access'}
];
export default function App(){
 return <main><section id="supercomputers"><LightField/><div className="content"><p className="eyebrow">The Open Skills Directory</p><h1>Agent skills for<br className="desktop-break"/> every coding agent</h1><div className="actions"><Go className="button" to="view:explore">Browse skills</Go><Go className="button secondary" to="view:studio">Open Studio</Go></div><div className="cards">{cards.map((card,i)=><article key={i} className="card open" tabIndex={0} aria-label={['One skill. Every agent.','Your agent. Your tools.','Registries and open standards.'][i]}><div className="number">0{i+1}/</div><div className="card-content"><h2>{card.title}</h2><p>{card.copy}</p></div><Go className="learn" to={card.to}>Learn more</Go></article>)}</div></div></section></main>
}
