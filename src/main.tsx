import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import './scroll.css';
import './artistic.css';

const github = 'https://github.com/Sujal00100';
const linkedin = 'https://www.linkedin.com/in/sujal-chouhan-dcs027';
const email = 'sujalchauhan78@gmail.com';

const projects = [
 { name: 'PromptForge', kind: 'Web platform', category: 'AI tools', id: '01', visual: 'prompt', description: 'A better starting point for every prompt. Optimize, compare, generate variations, and save your best ideas.', tags: ['React', 'Next.js', 'Groq'], repo: 'PromptForge-site', live: 'https://promptforgesite.netlify.app/', label: 'INTERNSHIP PROJECT' },
 { name: 'Tournament Organiser', kind: 'Full-stack application', category: 'Web apps', id: '02', visual: 'bracket', description: 'From the first matchup to the final standings. Organize tournaments with brackets, score reporting, and player rankings.', tags: ['Next.js', 'TypeScript', 'MongoDB'], repo: 'Tournament-Organiser', label: 'BUILT FOR COMPETITION' },
 { name: 'PromptForge Extension', kind: 'Chrome extension', category: 'AI tools', id: '03', visual: 'extension', description: 'Better prompts, right where you write. Compare rewrites and replace your draft inside ChatGPT and Claude.', tags: ['JavaScript', 'Manifest V3', 'Groq'], repo: 'PromptForge-extension', label: 'IN YOUR BROWSER' },
 { name: 'DSA PrepMaster', kind: 'Learning tool', category: 'Web apps', id: '04', visual: 'dsa', description: '150 curated problems. A 90-day roadmap. Track your progress, reveal pattern hints, and build a consistent practice habit.', tags: ['JavaScript', 'HTML', 'CSS'], repo: 'DSA-PrepMaster', live: 'https://dsa-prepmaster.vercel.app/', label: 'ONE PROBLEM AT A TIME' },
 { name: 'Prepwise', kind: 'Recruitment platform', category: 'AI tools', id: '05', visual: 'prep', description: 'An ongoing project exploring AI-powered resume analysis, ATS scoring, and conversational technical interviews.', tags: ['React', 'Python', 'FastAPI'], label: 'IN PROGRESS' },
];

function Icon({ name }: {name: string}) {
 return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{name === 'github' ? <><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .3-2 1-2 3-.4 6-1.5 6-6a5 5 0 0 0-1.3-3.5 5 5 0 0 0-.1-3.5s-1-.3-3.6 1.4a13 13 0 0 0-7 0C7.4 1.7 6.4 2 6.4 2a5 5 0 0 0-.1 3.5A5 5 0 0 0 5 9c0 4.5 3 5.6 6 6-.7.6-1 1.5-1 3v4"/></> : name === 'arrow' ? <><path d="M5 19 19 5M5 5h14v14"/></> : name === 'mail' ? <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></> : <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/></>}</svg>;
}

function Roulette() {
 const [choice, setChoice] = useState<'red'|'black'>('red');
 const [angle, setAngle] = useState(0);
 const [spinning, setSpinning] = useState(false);
 const [result, setResult] = useState('A little luck. A little fun.');
 const [wins, setWins] = useState(0);
 const [celebrate,setCelebrate]=useState(false);
 const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
 useEffect(() => () => clearTimeout(timer.current), []);
 function spin() {
  if (spinning) return;
  const bytes = new Uint32Array(1); crypto.getRandomValues(bytes);
  const segment = bytes[0] % 12;
  const target = (360 - (segment * 30 + 15)) % 360;
  setAngle(a => a + 1800 + (target - a % 360 + 360) % 360);
  setCelebrate(false); setSpinning(true); setResult('Let’s see where it lands…');
  timer.current = setTimeout(() => {
   const color = segment % 2 === 0 ? 'red' : 'black';
   const won = color === choice;
   if (won) {setWins(w => w + 1);setCelebrate(true);}
   setResult(`${color === 'red' ? 'Red' : 'Black'}! ${won ? 'Your lucky moment.' : 'Another spin, another chance.'}`);
   setSpinning(false);
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 3300);
 }
 return <section className={celebrate?"roulette won":"roulette"} aria-label="Red or black roulette game">
  {celebrate&&<div className="confetti" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{"--x":`${Math.cos(i*2.4)*180}px`,"--y":`${Math.sin(i*2.4)*230}px`,"--r":`${i*47}deg`,"--c":["#a0e8c4","#c5a6ef","#edc890"][i%3]} as React.CSSProperties}/>)}</div>}<div className="game-top"><span><i className="live-dot"/> INTERACTIVE BREAK</span><span>01 / PLAY</span></div>
  <div className="game-title"><h2>Feeling lucky?</h2><span>✦</span></div>
  <p>Pick a color. Give it a spin.</p>
  <div className="wheel-stage"><div className="pointer"/><div className="wheel" style={{transform:`rotate(${angle}deg)`}}><div className="wheel-lines"/></div><div className="wheel-hub">✦</div><span className="orbit-dot"/></div>
  <div className="game-controls"><div className="choices" role="group" aria-label="Choose your color">{(['red','black'] as const).map(c => <button key={c} disabled={spinning} aria-pressed={choice===c} className={choice===c?'chosen':''} onClick={()=>setChoice(c)}><i className={`color-dot ${c}`}/>{c}{choice===c && <span>✓</span>}</button>)}</div><button className="spin-button" disabled={spinning} onClick={spin}>{spinning?'Spinning…':'Spin the wheel'} <span>↗</span></button></div>
  <div className="game-result" role="status">{result}<span>{wins} wins</span></div>
  <div className="game-note">JUST FOR FUN · 50/50 ODDS · NO STAKES</div>
 </section>;
}

function ProjectArt({type}: {type:string}) {
 return <div className={`project-art ${type}`} aria-hidden="true">{type==='bracket' ? <div className="bracket-art"><div><span>TEAM ALPHA <b>2</b></span><span>TEAM NOVA <b>1</b></span></div><em>→</em><div><span className="winner">ALPHA ↗</span></div></div> : type==='dsa' ? <div className="dsa-art"><div className="progress-ring">90<small>DAY ROADMAP</small></div><div><span>✓ Two Sum</span><span>✓ Valid Parentheses</span><span>○ Merge Intervals</span></div></div> : type==='prep' ? <div className="prep-art"><span>prepwise<span className="mint">_</span></span><div className="wave">▂ ▅ ▃ █ ▅ ▂ ▆ █ ▃ ▅ ▂</div><small>Your next chapter starts here.</small></div> : <div className="prompt-art"><div><span className="mint">✦</span> {type==='extension'?'PromptForge / extension':'PromptForge'}<span className="art-dots">•••</span></div><p>{type==='extension'?'Your prompt, with more clarity.':'Good ideas deserve better prompts.'}</p><div className="fake-input">{type==='extension'?'Original → Optimized':'Describe what you want to create…'} <span>↗</span></div><small>✧ {type==='extension'?'COMPARE · REFINE · REPLACE':'OPTIMIZE · COMPARE · SAVE'}</small></div>}</div>;
}

function ProjectPreview({project,onClose}: {project:typeof projects[number];onClose:()=>void}) {
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const node=dialog.current!;const previous=document.activeElement as HTMLElement|null;const overflow=document.body.style.overflow;node.showModal();document.body.style.overflow='hidden';return()=>{node.close();document.body.style.overflow=overflow;previous?.focus({preventScroll:true});};},[]);
 return <dialog ref={dialog} className={`project-preview paper-${project.visual}`} aria-labelledby="preview-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
 <button className="preview-close" onClick={onClose} aria-label="Close project preview" autoFocus>×</button>
 <div className="preview-visual"><ProjectArt type={project.visual}/></div>
 <div className="preview-content"><div className="project-kicker">{project.label}<span>PROJECT / {project.id}</span></div><h2 id="preview-title">{project.name}</h2><p>{project.description}</p><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{project.live&&<a className="project-demo" href={project.live} target="_blank" rel="noreferrer">Live demo <Icon name="arrow"/></a>}{project.repo&&<a href={`${github}/${project.repo}`} target="_blank" rel="noreferrer">Source code <Icon name="github"/></a>}{!project.repo&&<span className="progress-badge">In development · link coming later</span>}</div><span className="preview-footnote">Press Esc or click outside to close</span></div>
 </dialog>;
}

function ProjectDeck() {
 const [selected,setSelected]=useState(0);
 const [shuffling,setShuffling]=useState(false);
 const [open,setOpen]=useState(false);
 const busy=useRef(false);
 const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function shuffle(direction=1){if(busy.current)return;busy.current=true;setShuffling(true);timer.current=setTimeout(()=>{setSelected(i=>(i+direction+projects.length)%projects.length);setShuffling(false);busy.current=false;},window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:380);}
 const current=projects[selected];
 return <div className="project-deck entrance">
 <div className="deck-heading"><span><i className="live-dot"/> SELECTED WORK</span><span>05 PROJECTS</span></div>
 <button type="button" className={`deck-stage shuffle-stage ${shuffling?'deck-shuffling':''}`} aria-label={`Shuffle to next project. Selected ${current.name}`} onClick={()=>shuffle()} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shuffle(e.key==='ArrowLeft'?-1:1);}}}>
 {projects.map((p,i)=>{const slot=(i-selected+projects.length)%projects.length;return <span key={p.id} className={`deck-card paper-${p.visual} ${slot===0?'is-front':''}`} style={{'--slot':slot,'--closed-angle':`${[0,-6,6,-10,10][slot]}deg`,'--fan-x':`${(slot-2)*55}px`,'--fan-y':`${Math.abs(slot-2)*20}px`,'--fan-angle':`${(slot-2)*8.5}deg`,'--layer':5-slot} as React.CSSProperties} aria-hidden="true"><span className="deck-card-meta">{p.id}<span>{p.kind}</span></span><ProjectArt type={p.visual}/><span className="deck-card-name">{p.name}</span><span className="deck-card-tag">{p.label}</span><span className="deck-card-corner">↻</span></span>})}
 </button>
 <div className="deck-selection"><div aria-live="polite" aria-atomic="true"><span>{String(selected+1).padStart(2,'0')} / 05</span><strong>{current.name}</strong></div><button className="primary deck-open" disabled={shuffling} onClick={()=>setOpen(true)}>Open project <Icon name="arrow"/></button></div>
 <div className="deck-navigation"><button onClick={()=>shuffle(-1)} aria-label="Previous project">←</button><p><span className="desktop-hint">Hover to unfold · Click to shuffle</span><span className="touch-hint">Tap the deck to shuffle</span></p><button onClick={()=>shuffle()} aria-label="Next project">→</button></div>
 {open&&<ProjectPreview project={current} onClose={()=>setOpen(false)}/>}
 </div>;
}

function App() {
 const [active,setActive]=useState('hello');
 const [menu,setMenu]=useState(false);
 const [filter,setFilter]=useState('All projects');
 const [copied,setCopied]=useState(false);
 const [word,setWord]=useState(0);
 const navItems=[['hello','Home'],['about-me','About'],['experience','Experience'],['projects','Projects'],['contact','Contact']];
 const interests=['web experiences.','AI-powered tools.','useful software.'];
 useEffect(()=>{
  document.title='Sujal Chouhan | Developer Portfolio';
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const nodes=document.querySelectorAll<HTMLElement>('.reveal');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  nodes.forEach(el=>observer.observe(el));
  let frame=0;
  const update=()=>{frame=0;const at=window.innerHeight*.32;let current='hello';navItems.forEach(([id])=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=at)current=id;});setActive(current);const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll',`${max>0?scrollY/max*100:0}%`);};
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
  window.addEventListener('scroll',onScroll,{passive:true});update();
  const rotation=setInterval(()=>{if(!reduced.matches)setWord(w=>(w+1)%3);},3200);
  const followHash=()=>{const target=document.getElementById(location.hash.slice(1));if(target){target.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});requestAnimationFrame(update);}};
  window.addEventListener('hashchange',followHash);
  const initialJump=setTimeout(()=>{if(location.hash){document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});update();}},100);
  return()=>{observer.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('hashchange',followHash);clearTimeout(initialJump);cancelAnimationFrame(frame);clearInterval(rotation);};
 },[]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).dataset.visible='true';observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.project-card').forEach(el=>observer.observe(el));return()=>observer.disconnect();},[filter]);
 async function copyEmail(){try{await navigator.clipboard.writeText(email);setCopied(true);}catch{window.location.href=`mailto:${email}`;}}
 function tilt(event:React.PointerEvent<HTMLElement>){if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const el=event.currentTarget,r=el.getBoundingClientRect();const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;el.style.setProperty('--rx',`${(0.5-y)*7}deg`);el.style.setProperty('--ry',`${(x-.5)*8}deg`);el.style.setProperty('--mx',`${x*100}%`);el.style.setProperty('--my',`${y*100}%`);}
 function untilt(event:React.PointerEvent<HTMLElement>){event.currentTarget.style.setProperty('--rx','0deg');event.currentTarget.style.setProperty('--ry','0deg');}
 return <><a className="skip" href="#main">Skip to content</a><div className="ambient"/><div className="scroll-progress"/><div className="workspace scroll-site">
 <header><a href="#hello" className="brand"><span className="brand-mark">sc<span>_</span></span><span>sujal-chouhan<span className="muted">.dev</span></span></a><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?'✕':'☰'}</button><nav id="navigation" className={menu?'open':''} aria-label="Main navigation">{navItems.map(([id,label],i)=><a href={`#${id}`} key={id} onClick={()=>setMenu(false)} aria-current={active===id?'location':undefined} className={active===id?'active':''}><span className="nav-number">0{i+1}</span>{label}{id==='contact'&&<span className="contact-spark">↗</span>}</a>)}</nav></header>
 <main id="main" tabIndex={-1}>
 <section id="hello" className="home scroll-section" onPointerMove={e=>{if(e.pointerType==='mouse'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--px',`${(e.clientX-r.left)/r.width*100}%`);e.currentTarget.style.setProperty('--py',`${(e.clientY-r.top)/r.height*100}%`);}}}>
 <div className="hero-gridlines" aria-hidden="true"/><div className="home-overline"><span><i className="live-dot"/> WEB DEVELOPMENT / AI TOOLS</span><span>NIT HAMIRPUR / INDIA</span></div>
 <div className="hero-grid"><div className="hero-copy"><div className="eyebrow entrance">// hello, world. I’m</div><h1 className="entrance">Sujal<br/><span className="surname">Chouhan<span className="mint">.</span></span></h1><div className="role entrance">Computer Science &amp; Engineering Student</div><p className="build-line entrance">I turn curiosity into<br/><span key={word} className="rotating-word">{interests[word]}</span></p><p className="intro entrance">A developer in the making, building thoughtful<br className="desktop-break"/> experiences for the web and beyond.</p><div className="hero-actions entrance"><a className="primary" href="#projects">Explore my work <Icon name="arrow"/></a><a className="secondary" href="./Sujal-Chouhan-Resume.pdf" download>Download résumé <span>↓</span></a></div></div>
 <ProjectDeck/></div>
 <div className="home-bottom"><a href="#about-me" className="scroll-cue"><span>↓</span> SCROLL TO EXPLORE</a><div>React <b>·</b> TypeScript <b>·</b> Tailwind <b>·</b> Node.js</div><span className="hero-index">01 / THE INTRODUCTION</span></div>
 </section>

 <section id="about-me" className="long-section scroll-section"><div className="section-intro reveal"><div className="eyebrow">01 / BEHIND THE SCREEN</div><h2>A curious mind.<br/>A builder <em>at heart.</em></h2></div><div className="about-grid"><div className="portrait-wrap reveal"><div className="portrait-frame"><img src="./sujal-portrait.jpeg" alt="Sujal Chouhan wearing glasses and a black shirt" width="413" height="531" loading="lazy"/><div className="portrait-overlay"><span>SUJAL CHOUHAN</span><small>Kullu, Himachal Pradesh ↗</small></div></div><div className="portrait-caption"><span>FIG. 01</span> THE HUMAN BEHIND THE COMMITS</div></div><div className="about-story reveal"><h3>Hey, I’m Sujal<span className="mint">.</span></h3><p>I’m from Kullu, Himachal Pradesh, and I’m pursuing a five-year dual degree in Computer Science &amp; Engineering at NIT Hamirpur. I like taking an idea from “what if?” to something you can actually use.</p><p>My work lives somewhere between web development, AI tools, and problem solving. I care about how things work and how they feel to the people using them.</p><p>Outside the editor, I’ve brought people together through esports and college events with Resurgence Esports.</p><div className="education-strip"><span>2023 — 2028</span><strong>B.Tech + M.Tech · NIT Hamirpur</strong><small>Computer Science &amp; Engineering · CGPA 7.9/10</small></div><a className="secondary" href={linkedin} target="_blank" rel="noreferrer">Let’s connect <Icon name="linkedin"/></a></div></div><div className="toolkit reveal"><div><span className="eyebrow">MY EVERYDAY TOOLKIT</span><h3>Tools for turning ideas into things.</h3></div><div className="skill-cloud">{['React','TypeScript','JavaScript','Python','C++','Tailwind CSS','Node.js','Express.js','MongoDB','MySQL','Git','Vite'].map((s,i)=><span key={s} style={{'--i':i} as React.CSSProperties}><i>{['⌘','◇','{ }','↗'][i%4]}</i>{s}</span>)}</div></div></section>
 <section id="experience" className="long-section experience-section scroll-section"><div className="section-intro reveal"><div className="eyebrow">02 / LEARNING THROUGH DOING</div><h2>Small steps.<br/><em>Real experience.</em></h2><p>Building skills, shipping ideas, and learning with people.</p></div><div className="experience-list"><article className="experience-card reveal"><div className="timeline-marker">01</div><div className="experience-date">JUN — JUL 2026<span>6 WEEKS · VIRTUAL</span></div><div className="experience-detail"><span className="experience-type">INTERNSHIP</span><h3>Gen AI &amp; Cloud Computing</h3><h4>IBM SkillsBuild · BharatCares</h4><p>Explored prompt engineering, optimization, and application deployment through a program organized by BharatCares (CSRBOX Group) with AICTE and IBM SkillsBuild.</p><p>Built PromptForge with the internship team and deployed the application on Netlify.</p><div className="tags"><span>Prompt engineering</span><span>Generative AI</span><span>Netlify</span></div></div></article><article className="experience-card reveal"><div className="timeline-marker">02</div><div className="experience-date">JUN 2025 — JAN 2026<span>NIT HAMIRPUR</span></div><div className="experience-detail"><span className="experience-type">LEADERSHIP</span><h3>Co-Convenor</h3><h4>Resurgence Esports</h4><p>Coordinated a team of 50+ students across event planning, media, campaigns, and technical activities. Helped organize esports and recreational events, including a paintball event with 200+ participants.</p><div className="tags"><span>Team coordination</span><span>Event operations</span><span>Community</span></div></div></article></div></section>
 <section id="projects" className="long-section projects-section scroll-section"><div className="section-intro reveal"><div className="eyebrow">03 / SELECTED WORK</div><h2>Ideas out of my head.<br/><em>Into your browser.</em></h2><p>A few things I’ve built, explored, and kept improving.</p></div><div className="project-filter" role="group" aria-label="Filter projects">{['All projects','AI tools','Web apps'].map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}<span>{f==='All projects'?5:projects.filter(p=>p.category===f).length}</span></button>)}</div><p className="stack-instruction">Scroll through the collection <span>↓</span></p><div className="project-grid">{projects.filter(p=>filter==='All projects'||p.category===filter).map((p,i)=><article id={`project-${p.id}`} className={`project-card paper-${p.visual}`} key={p.id} onPointerMove={tilt} onPointerLeave={untilt} style={{'--order':i,'--stack-rotation':`${i%2===0?-0.8:0.7}deg`} as React.CSSProperties}><ProjectArt type={p.visual}/><div className="project-body"><div className="project-kicker">{p.label}<span>/{p.id}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.live&&<a className="project-demo" href={p.live} target="_blank" rel="noreferrer">Live demo <Icon name="arrow"/></a>}{p.repo&&<a href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">Source code <Icon name="github"/></a>}{!p.repo&&<span className="progress-badge"><i className="live-dot"/> In progress · link coming later</span>}</div></div></article>)}</div></section>
 <section id="play" className="long-section play-section scroll-section"><div className="play-copy reveal"><div className="eyebrow">04 / A LITTLE DETOUR</div><h2>All work?<br/><em>Not quite.</em></h2><p>Take a break. Pick a color and see where the wheel lands. A tiny experiment in interaction, animation, and a little bit of luck.</p><span className="play-disclaimer">JUST FOR FUN. NO MONEY. NO STAKES.</span><a className="secondary" href="#contact">Skip to say hello <Icon name="arrow"/></a></div><div className="play-game reveal"><Roulette/></div></section>
 <section id="contact" className="long-section contact-page scroll-section"><div className="contact-orb" aria-hidden="true"/><div className="reveal"><div className="eyebrow">05 / YOUR MOVE</div><h2>Good things start<br/>with <em>a hello.</em><span className="mint">↗</span></h2><p>Have a project, an opportunity, or an interesting idea?<br/>Let’s start a conversation.</p><a className="email-display" href={`mailto:${email}`}>{email}<Icon name="arrow"/></a><div className="hero-actions"><a className="primary" href={`mailto:${email}`}>Say hello <Icon name="mail"/></a><button className="secondary" onClick={copyEmail}>{copied?'Copied ✓':'Copy email'}<span>⧉</span></button><span className="sr-only" role="status">{copied?'Email copied to clipboard':''}</span></div><div className="contact-socials"><a href={github} target="_blank" rel="noreferrer"><Icon name="github"/><span>GITHUB<small>@Sujal00100</small></span><Icon name="arrow"/></a><a href={linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/><span>LINKEDIN<small>Let’s connect</small></span><Icon name="arrow"/></a></div></div></section>
 </main><footer><a className="footer-brand" href="#hello">sc<span className="mint">_</span></a><span>Built with curiosity. Always evolving.</span><a className="back-top" href="#hello">Back to top ↑</a></footer></div></>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);


