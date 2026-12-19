import {useRef, useState} from 'react';
import { Go } from '../shared/nav.jsx';
import claudeArt from './art/claude-code.svg';
import codexArt from './art/openai-codex.svg';
import copilotArt from './art/github-copilot.svg';
import cursorArt from './art/cursor.svg';

const products = [
  {name:'Claude Code', description:'Agentic coding in your terminal with first-class Agent Skills.', image:claudeArt, to:'agent:claude-code'},
  {name:'OpenAI Codex', description:'Cloud-connected coding agent that discovers skills automatically.', image:codexArt, to:'agent:openai-codex'},
  {name:'GitHub Copilot', description:'Skills-aware agent mode inside your editor and on GitHub.', image:copilotArt, to:'agent:github-copilot'},
  {name:'Cursor', description:'AI-first editor whose Composer agent reads project skills.', image:cursorArt, to:'agent:cursor'}
];

export default function App(){
  const [active,setActive] = useState(0);
  const panels = useRef([]);
  function onKey(event,index){
    let next;
    if(event.key==='ArrowRight'||event.key==='ArrowDown') next=(index+1)%4;
    if(event.key==='ArrowLeft'||event.key==='ArrowUp') next=(index+3)%4;
    if(event.key==='Home') next=0;
    if(event.key==='End') next=3;
    if(next!==undefined){event.preventDefault();setActive(next);panels.current[next]?.focus();}
  }
  return <main><section className="engines" aria-labelledby="engines-title">
    <div className="container">
      <div className="intro">
        <h2 id="engines-title">The agents behind every skill</h2>
        <div className="description">Pick your target coding agent and get the exact install paths, rules files and MCP config it expects.</div>
      </div>
      <div className="accordion" aria-label="Supported coding agents">
        {products.map((product,i)=><button key={product.name} type="button" ref={e=>panels.current[i]=e} className={'panel'+(active===i?' active':'')} aria-expanded={active===i} aria-controls={'details-'+i} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={e=>onKey(e,i)}>
          <div className="image"><img src={product.image} alt={product.name}/></div>
          <div className="panel-inner"><div className={'text'+(product.to?' with-link':'')}>
            <h3>{product.name}</h3>
            <div className="details" id={'details-'+i} aria-hidden={active!==i}>{product.description}</div>
            {product.to&&<Go className="learn" to={product.to} tabIndex={active===i?0:-1} onClick={e=>e.stopPropagation()}>Learn more</Go>}
          </div></div>
          <div className="indicator"/>
        </button>)}
      </div>
    </div>
    <div className="section-border"/>
  </section></main>;
}
