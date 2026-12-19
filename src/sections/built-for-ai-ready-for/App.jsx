import { useEffect, useRef, useState } from 'react';
import { DotLottie } from '@lottiefiles/dotlottie-web';
import './style.css';

const items = [
 ['Install anywhere.', 'Every skill ships with ready-to-copy install commands and the exact project, global and shared paths for Claude Code, Codex, Copilot, Cursor, Antigravity and more.'],
 ['Verified, not guessed.', 'See which runtime tools each agent really supports — shell, browser, MCP, git — and filter the catalogue by verified compatibility.'],
 ['Progressive disclosure, handled.', 'Skills load only the context an agent needs, exactly when it needs it, so large skill libraries stay fast and token-efficient.'],
 ['Author once. Share everywhere.', 'Build SKILL.md packages in Studio, preview them for every target agent, and publish to open registries.']
];
const segments = [[180,209,239],[120,149,179],[60,89,119],[0,29,59]];

function LayerAnimation({ active }) {
 const canvas = useRef(null), player = useRef(null), current = useRef(0), desired = useRef(active), exiting = useRef(false);
 desired.current = active;
 useEffect(() => {
  DotLottie.setWasmUrl('https://assets.21st.dev/42nd/studio/184c6683a8aa3a6add9dcb37043c63f61b92c7719fd500b79aa4801b470f1768/assets/dotlottie-player.wasm');
  const animation = new DotLottie({ canvas:canvas.current, src:'https://assets.21st.dev/42nd/studio/184c6683a8aa3a6add9dcb37043c63f61b92c7719fd500b79aa4801b470f1768/assets/layers.json', autoplay:false, loop:false, speed:2 });
  player.current = animation;
  const enter = () => {
   current.current=desired.current;
   const [start,mid,end]=segments[current.current];
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){animation.setSegment(start,end);animation.setFrame(mid);return;}
   animation.setSegment(start,mid);animation.setFrame(start);animation.play();
  };
  const complete = () => { if(exiting.current){exiting.current=false;enter();} };
  animation.addEventListener('load',enter);animation.addEventListener('complete',complete);
  return () => {animation.destroy();player.current=null;};
 },[]);
 useEffect(() => {
  const animation=player.current;
  if(!animation?.isLoaded || current.current===active)return;
  const [start,mid,end]=segments[current.current];
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){current.current=active;animation.setSegment(...[segments[active][0],segments[active][2]]);animation.setFrame(segments[active][1]);return;}
  exiting.current=true;animation.setSegment(mid,end);animation.setFrame(mid);animation.play();
 },[active]);
 return <div className="animation" aria-label="Animated layers: install paths, verified tools, progressive disclosure, and skill authoring" role="img"><div><canvas ref={canvas}/></div></div>;
}
export default function App(){
 const [active,setActive]=useState(0);const buttons=useRef([]);
 function navigate(event,index){let next=index;if(event.key==='ArrowDown')next=(index+1)%4;else if(event.key==='ArrowUp')next=(index+3)%4;else if(event.key==='Home')next=0;else if(event.key==='End')next=3;else return;event.preventDefault();buttons.current[next].focus();}
 return <main><section className="ai-section"><div className="container"><h2>Built for agents. Ready for real work.</h2><div className="columns"><div className="accordion">{items.map(([title,description],i)=><div className="accordion-item" key={title}><span className="number" aria-hidden="true">0{i+1}<em>/</em></span><div className="item-column"><h3><button ref={e=>buttons.current[i]=e} onClick={()=>setActive(i)} onKeyDown={e=>navigate(e,i)} aria-expanded={active===i} aria-controls={'panel-'+i} id={'button-'+i} data-locked={active===i}><span className="title">{title}</span><span className="toggle" aria-hidden="true">{active===i?'−':'+'}</span></button></h3><div className={'panel '+(active===i?'open':'')} id={'panel-'+i} role="region" aria-labelledby={'button-'+i} inert={active!==i}><div>{description}</div></div></div></div>)}</div><LayerAnimation active={active}/></div></div></section></main>;
}
