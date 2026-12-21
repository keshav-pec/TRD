'use strict';

const pages = window.TRD_SOURCE.map(p => ({...p, notes: [], problems: [], traces: []}));
let activePage;
for (const line of window.TRD_NOTES.trim().split('\n')) {
  if (line.startsWith('@')) {
    const [number, summary] = line.slice(1).split('|');
    activePage = pages[Number(number)-1]; activePage.summary = summary;
  } else {
    const [range, title, explanation] = line.split('|');
    const [start, end = start] = range.split('-').map(Number);
    activePage.notes.push({start, end, title, explanation});
  }
}
for (const line of window.TRD_PRACTICE.trim().split('\n')) {
  if (line.startsWith('@')) activePage = pages[Number(line.slice(1))-1];
  else {
    const [title, difficulty, statement, input, output, solution, complexity, body] = line.split('§');
    activePage.problems.push({title,difficulty,statement,input:input.replaceAll('\\n','\n'),output:output.replaceAll('\\n','\n'),solution,complexity,body:body.replaceAll('↵','\n')});
  }
}
let activeTrace;
for (const line of window.TRD_TRACES.trim().split('\n')) {
  if (line.startsWith('@')) {
    const [number,title,intro] = line.slice(1).split('|');
    activePage = pages[Number(number)-1];
    activeTrace = {title,intro,frames:[]};
    activePage.traces.push(activeTrace);
  } else {
    const [title, description, rows, nodes='', edges=''] = line.split('§');
    if (title==='GRAPH') {
      activeTrace.graph = {
        nodes:description.split(';').map(n=>{const [id,x,y]=n.split(',');return {id,x:+x,y:+y};}),
        edges:rows.split(';').map(e=>{const [from,to,label='',direction='']=e.split(',');return {from,to,label,direction};})
      };
    } else {
      activeTrace.frames.push({title,description,rows:rows.split(';').map(row=>{const sep=row.indexOf('=');return {label:row.slice(0,sep),cells:row.slice(sep+1).split(',')};}),nodes:nodes.split(',').filter(Boolean),edges:edges.split(',').filter(Boolean).map(Number)});
    }
  }
}

// Make the reference snippets available to every downloadable/copyable C++ program.
const dependencyPages = {6:[4],17:[9,10],20:[19]};
const base = '#include <bits/stdc++.h>\n#include <cassert>\nusing namespace std;\nusing ll = long long;\nusing vi = vector<ll>;\n';
function referenceCode(number) {
  return number===1 ? pages[0].lines.slice(0,34).join('\n') : pages[number-1].lines.join('\n');
}
function programPrefix(number) {
  if(number===1) return base;
  return base + [...(dependencyPages[number]||[]),number].map(n=>`\n// Reference page ${n}\n${referenceCode(n)}\n`).join('');
}
function formatBody(body) {
  let lines=[], buffer='', level=0, parens=0, quote='', escaped=false;
  const flush=()=>{const value=buffer.trim(); if(value)lines.push('  '.repeat(Math.max(0,level))+value);buffer='';};
  for(const ch of body){
    if(quote){buffer+=ch;if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch===quote)quote='';continue;}
    if(ch==='"'||ch==="'"){quote=ch;buffer+=ch;continue;}
    if(ch==='(')parens++;else if(ch===')')parens--;
    if(ch==='{' && parens===0){buffer+=ch;flush();level++;}
    else if(ch==='}' && parens===0){flush();level=Math.max(0,level-1);buffer=ch;}
    else if(ch===';'&&parens===0){buffer+=ch;flush();}
    else if(ch==='\n'){flush();}
    else if(buffer.trim()==='}'&&!/\s/.test(ch)){flush();buffer+=ch;}
    else buffer+=ch;
  }
  flush();return lines.join('\n');
}
function fullProgram(pageNumber, problem) {
  return programPrefix(pageNumber)+'\nint main() {\n  ios::sync_with_stdio(false);\n  cin.tie(nullptr);\n'+formatBody(problem.body).split('\n').map(line=>'  '+line).join('\n')+'\n  return 0;\n}\n';
}
window.TRD_DATA={pages,fullProgram,programPrefix,formatBody};

if(typeof document!=='undefined'){
const $ = id=>document.getElementById(id);
const escape = value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const numberLabel = n=>String(n).padStart(2,'0');
const groups = [
  ['Foundations',1,3],['Mathematics',4,6],['Data structures',7,10],['Graph algorithms',11,14],['Trees & flow',15,18],['Strings & DP',19,22],['Advanced patterns',23,25]
];
const shortTitles = [
 'Base template & stress tests','STL, PBDS & binary search','Array patterns','Modular math & CRT','Factors, MEX & intervals','Combinatorics & matrices','DSU & Kruskal','Fenwick & sparse table','Iterative segment tree','Lazy segment tree','BFS, topo & bipartite','Shortest paths','SCC & 2-SAT','Bridges & articulation','Binary lifting & LCA','Rerooting & diameter','Heavy-light decomposition','Dinic & matching','KMP, Z & hashing','Trie & Manacher','DP essentials','Digit DP, intervals & CHT','Computational geometry','Games & XOR','Mo, MITM & bitmask DP'
];
function readState(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}}
function writeState(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
const learned = new Set(readState('trd-learned-v1',[]));
const solved = new Set(readState('trd-solved-v1',[]));
const collapsedGroups = new Set(readState('trd-groups-v1',[]));
let pageNumber=1, tabName='learn', timer=null, toastTimer=null;
let frameIndex=0, traceIndex=0, playbackSpeed=1;
const currentTrace=()=>pages[pageNumber-1].traces[traceIndex];
const mobile=()=>matchMedia('(max-width: 740px)').matches;
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
function setTheme(theme, persist=false){
  document.documentElement.dataset.theme=theme;
  const action=theme==='dark'?'Switch to light mode':'Switch to dark mode';
  $('theme-toggle').setAttribute('aria-label',action);
  $('theme-toggle').title=action;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#141f20':'#fcfcfb';
  if(persist)writeState('trd-theme-v1',theme);
  if($('graph-canvas')){
    const trace=currentTrace();
    drawGraph(trace,trace.frames[frameIndex]);
  }
}
const savedTheme=readState('trd-theme-v1',null);
setTheme(savedTheme==='light'||savedTheme==='dark'?savedTheme:systemTheme.matches?'dark':'light');
$('theme-toggle').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true));
systemTheme.addEventListener('change',e=>{if(!readState('trd-theme-v1',null))setTheme(e.matches?'dark':'light');});
function updateProgress(){
  $('progress-count').textContent=`${learned.size}/25`;
  $('progress-fill').style.width=`${learned.size/25*100}%`;
  $('practice-count').textContent=`${solved.size} of 75 problems solved`;
  $('header-progress').textContent=`${learned.size}/25 lessons · ${solved.size}/75 solved`;
}
function renderSidebar(){
  const query=$('search').value.trim().toLowerCase();
  let hits=0;
  $('chapters').innerHTML=groups.map(([name,start,end],groupIndex)=>{
    const matches=pages.slice(start-1,end).filter(p=>!query||`${p.number} ${p.title} ${shortTitles[p.number-1]} ${p.summary} ${p.lines.join(' ')} ${p.notes.map(x=>x.title).join(' ')}`.toLowerCase().includes(query));
    if(!matches.length)return '';
    hits+=matches.length;
    const expanded=query||!collapsedGroups.has(groupIndex);
    return `<div class="chapter-group"><button type="button" class="group-title" data-group="${groupIndex}" aria-expanded="${Boolean(expanded)}"><span>${escape(name)}</span><span aria-hidden="true">⌄</span></button><div ${expanded?'':'hidden'}>${matches.map(p=>`<a href="#page-${numberLabel(p.number)}/learn" data-page="${p.number}" class="chapter-item ${p.number===pageNumber?'active':''}" ${p.number===pageNumber?'aria-current="page"':''}><span class="chapter-number">${numberLabel(p.number)}</span><span class="chapter-name">${escape(shortTitles[p.number-1])}</span>${learned.has(p.number)?'<span class="chapter-check" aria-label="Learned">✓</span>':''}</a>`).join('')}</div></div>`;
  }).join('');
  $('search-empty').hidden=hits!==0;
}
function highlight(line){
  const tokens=line.match(/\/\/.*$|#\s*\w+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:alignas|assert|auto|bool|break|case|char|class|const|constexpr|continue|default|do|else|for|if|int|ll|long|namespace|nullptr|private|public|return|short|signed|static|struct|template|typedef|typename|ull|unsigned|using|void|while|true|false)\b|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:ULL|LL|UL)?\b|[^]/gi)||[];
  return tokens.map(t=>{
    let cls='';
    if(t.startsWith('//'))cls='code-comment';else if(t.startsWith('#'))cls='code-directive';else if(t.startsWith('"')||t.startsWith("'"))cls='code-string';else if(/^\d/.test(t))cls='code-number';else if(/^[A-Za-z_]+$/.test(t)&&t.length>1)cls='code-keyword';
    return cls?`<span class="${cls}">${escape(t)}</span>`:escape(t);
  }).join('');
}
function codeBlock(lines,start=1){return `<div class="code-wrap" tabindex="0" aria-label="C++ code, horizontally scrollable"><pre class="code"><code>${lines.map((line,i)=>`<span class="code-line"><span class="line-no" aria-hidden="true">${start+i}</span>${highlight(line)}</span>`).join('')}</code></pre></div>`;}
function notify(message){const toast=$('toast');toast.textContent=message;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2200);}
async function copyText(value){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(value);notify('Copied to clipboard');return;}}catch{}
  const el=document.createElement('textarea');el.value=value;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();let ok=false;try{ok=document.execCommand('copy');}catch{}el.remove();notify(ok?'Copied to clipboard':'Clipboard unavailable. You can select the code manually.');
}
function renderLearn(page){
  return `<div class="section-head"><div><h2>Code walkthrough</h2><p>Line numbers follow the original page, excluding its header and footer.</p></div><button class="btn compact" data-copy="reference">Copy ${page.number===1?'template':'page code'}</button></div><div class="walkthrough">${page.notes.map(note=>`<article class="step-card"><div class="step-title"><h3>${escape(note.title)}</h3><span class="line-range">${note.start===note.end?'LINE':'LINES'} ${numberLabel(note.start)}${note.start===note.end?'':'–'+numberLabel(note.end)}</span></div><div class="step-grid">${codeBlock(page.lines.slice(note.start-1,note.end),note.start)}<div class="step-explanation">${escape(note.explanation)}</div></div></article>`).join('')}</div>`;
}
function renderPractice(page){
  return `<div class="section-head"><div><h2>Practice problems</h2><p>Try each problem, predict the sample output, and reveal the worked C++17 solution.</p></div></div><div class="practice-stack">${page.problems.map((p,i)=>{
    const key=`${page.number}-${i+1}`;
    return `<article class="practice-card" data-problem="${i}"><div class="practice-head"><div class="problem-index">${numberLabel(i+1)}</div><div class="practice-title"><h3>${escape(p.title)}</h3><span class="difficulty ${p.difficulty.toLowerCase()}">${escape(p.difficulty)}</span></div><label class="solved-label"><input type="checkbox" data-solved="${key}" ${solved.has(key)?'checked':''}> Solved</label></div><div class="problem-body"><p>${escape(p.statement)}</p><div class="samples"><div class="sample"><div class="sample-heading">Sample input</div><pre>${escape(p.input)}</pre></div><div class="sample"><div class="sample-heading">Sample output</div><pre>${escape(p.output)}</pre></div></div><details class="sample-check"><summary>Test your predicted output</summary><div class="check-body"><textarea aria-label="Your predicted sample output" placeholder="Enter your output here"></textarea><button class="btn compact" data-check="${i}">Check output</button><div class="check-feedback" aria-live="polite"></div></div></details></div><details class="solution"><summary>Reveal solution and C++ code</summary><div class="solution-content"><p>${escape(p.solution)}</p><div class="complexity">${escape(p.complexity)}</div><div class="solution-toolbar"><span>Solution body · main()</span><button class="btn compact" data-copy="program" data-problem-id="${i}">Copy full C++ program</button></div>${codeBlock(formatBody(p.body).split('\n'))}<details class="sample-check full-source"><summary>View full compilable program</summary><div>${codeBlock(fullProgram(page.number,p).trimEnd().split('\n'))}</div></details></div></details></article>`;
  }).join('')}</div>`;
}
function renderVisual(page){
  const trace=page.traces[traceIndex];
  return `<div class="section-head visual-section-head"><div><h2>Algorithm visualizations</h2><p>Choose a walkthrough, then step through the algorithm's state.</p></div><span class="visual-total">${page.traces.length} walkthroughs</span></div>
  <div class="visual-picker" role="group" aria-label="Choose an algorithm walkthrough">${page.traces.map((item,index)=>`<button type="button" class="visual-choice ${traceIndex===index?'selected':''}" data-trace="${index}" aria-pressed="${traceIndex===index}"><span class="visual-choice-title">${escape(item.title)}</span><span class="visual-choice-meta"><span>${item.frames.length} steps</span><span aria-hidden="true">${traceIndex===index?'●':'→'}</span></span></button>`).join('')}</div>
  <section class="visual-card"><div class="visual-top"><div class="visual-title-row"><h2>${escape(trace.title)}</h2><span class="visual-step-total">${trace.frames.length} steps</span></div><p>${escape(trace.intro)}</p></div><div class="viz-body ${trace.graph?'has-graph':''}">${trace.graph?'<canvas id="graph-canvas" class="viz-canvas" width="620" height="390" role="img" aria-label="Graph algorithm trace; current step described below"></canvas>':''}<div class="visual-rows" id="visual-rows"></div></div><div class="visual-legend" aria-label="Highlight meanings"><span><i class="legend-dot focus"></i>Current operation</span><span><i class="legend-dot good"></i>Confirmed result</span><span><i class="legend-dot bad"></i>Rejected or removed</span></div><div class="visual-caption" aria-live="polite"><h3 id="frame-title"></h3><p id="frame-description"></p></div><div class="playbar"><button class="btn compact" id="frame-reset" title="Restart walkthrough" aria-label="Restart walkthrough">↺</button><button class="btn compact" id="frame-prev" aria-label="Previous visual step">←</button><button class="btn primary compact" id="frame-play">▶ Play</button><button class="btn compact" id="frame-next" aria-label="Next visual step">→</button><input type="range" id="frame-slider" min="0" max="${trace.frames.length-1}" value="0" aria-label="Visual step"><span class="frame-count" id="frame-count"></span><label class="speed-control"><span>Speed</span><select id="frame-speed" aria-label="Animation playback speed">${[.5,1,1.5,2].map(speed=>`<option value="${speed}" ${playbackSpeed===speed?'selected':''}>${speed}×</option>`).join('')}</select></label></div></section><p class="visual-tip">Use the arrows or drag the slider to inspect individual states. Adjust the playback speed as needed.</p>`;
}
function switchTrace(index){
  stopPlay();
  traceIndex=index;
  const page=pages[pageNumber-1];
  $('visual-panel').innerHTML=renderVisual(page);
  showFrame(0);
  $('visual-panel').querySelector(`[data-trace="${index}"]`).focus({preventScroll:true});
}
function drawGraph(trace,frame){
  const canvas=$('graph-canvas');if(!canvas)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const {width:w,height:h}=canvas, graph=trace.graph;
  const themeStyles=getComputedStyle(canvas);
  const color=name=>themeStyles.getPropertyValue(name).trim();
  ctx.clearRect(0,0,w,h);const coords = new Map(graph.nodes.map(n=>[n.id,{x:25+n.x/100*(w-50),y:25+n.y/100*(h-50)}]));
  const radius=23;
  graph.edges.forEach((edge,i)=>{
    const reversed=frame.edges.includes(-(i+1));
    const a=coords.get(reversed?edge.to:edge.from),b=coords.get(reversed?edge.from:edge.to);if(!a||!b)return;
    const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l;
    const x1=a.x+ux*radius,y1=a.y+uy*radius,x2=b.x-ux*radius,y2=b.y-uy*radius;
    const active=reversed||frame.edges.includes(i);ctx.strokeStyle=active?color('--graph-edge-active'):color('--graph-edge');ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=active?5:2.6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    if(edge.direction==='d'){
      ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-11*ux+6*uy,y2-11*uy-6*ux);ctx.lineTo(x2-11*ux-6*uy,y2-11*uy+6*ux);ctx.closePath();ctx.fill();
    }
    if(edge.label){const mx=(x1+x2)/2,my=(y1+y2)/2;ctx.font='bold 15px ui-monospace, monospace';const labelW=ctx.measureText(edge.label).width;ctx.fillStyle=color('--graph-bg');ctx.fillRect(mx-labelW/2-5,my-12,labelW+10,24);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=active?color('--graph-label-active'):color('--graph-label');ctx.fillText(edge.label,mx,my);}
  });
  for(const node of graph.nodes){const p=coords.get(node.id);const active=frame.nodes.includes(node.id);ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fillStyle=active?color('--graph-node-active'):color('--graph-node');ctx.fill();ctx.lineWidth=active?4:2;ctx.strokeStyle=active?color('--graph-node-border-active'):color('--graph-node-border');ctx.stroke();ctx.font='bold 21px ui-monospace, monospace';ctx.fillStyle=active?color('--graph-node-text-active'):color('--graph-node-text');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(node.id,p.x,p.y);}
}
function showFrame(index){
  const trace=currentTrace();frameIndex=Math.max(0,Math.min(index,trace.frames.length-1));const frame=trace.frames[frameIndex];
  $('visual-rows').innerHTML=frame.rows.map(row=>`<div class="visual-row"><div class="visual-row-label">${escape(row.label)}</div><div class="cells">${row.cells.map(value=>{const first=value[0];const cls=first==='*'?'focus':first==='+'?'good':first==='!'?'bad':value==='·'||value==='–'?'empty':'';return `<span class="cell ${cls}">${escape((['*','+','!'].includes(first)?value.slice(1):value).trim())}</span>`;}).join('')}</div></div>`).join('');
  $('frame-title').textContent=frame.title;$('frame-description').textContent=frame.description;$('frame-count').textContent=`${frameIndex+1} / ${trace.frames.length}`;$('frame-slider').value=frameIndex;$('frame-prev').disabled=frameIndex===0;$('frame-next').disabled=frameIndex===trace.frames.length-1;
  if(trace.graph)drawGraph(trace,frame);
  if(frameIndex===trace.frames.length-1&&timer)stopPlay();
}
function stopPlay(){if(timer){clearInterval(timer);timer=null;}if($('frame-play'))$('frame-play').textContent='▶ Play';}
function togglePlay(){
  if(timer){stopPlay();return;}const frames=currentTrace().frames;if(frameIndex===frames.length-1)showFrame(0);$('frame-play').textContent='Ⅱ Pause';timer=setInterval(()=>showFrame(frameIndex+1),1500/playbackSpeed);
}
function footer(page){return `<div class="lesson-footer">${page.number>1?`<a class="page-link" href="#page-${numberLabel(page.number-1)}/${tabName}"><span>←</span><span>${numberLabel(page.number-1)} · ${escape(shortTitles[page.number-2])}</span></a>`:'<span></span>'}${page.number<25?`<a class="page-link next" href="#page-${numberLabel(page.number+1)}/${tabName}"><span>${numberLabel(page.number+1)} · ${escape(shortTitles[page.number])}</span><span>→</span></a>`:'<span class="muted small">End of the reference</span>'}</div>`;}
function render(){
  stopPlay();const previousPage=pageNumber;const route=location.hash.match(/^#page-(\d{1,2})(?:\/(learn|visual|practice))?$/);pageNumber=route&&+route[1]>=1&&+route[1]<=25?+route[1]:1;tabName=route?.[2]||'learn';if(previousPage!==pageNumber)traceIndex=0;const page=pages[pageNumber-1];
  const group=groups.find(g=>pageNumber>=g[1]&&pageNumber<=g[2])[0];document.title=`${numberLabel(pageNumber)} · ${page.title} | TRD Study Guide`;
  $('lesson').innerHTML=`<div class="breadcrumb"><a href="#page-01/learn">Reference</a><span>›</span><span>${escape(group)}</span></div><div class="lesson-hero"><div class="hero-copy"><div class="lesson-meta"><span class="page-pill">Page ${numberLabel(page.number)} / 25</span><span class="meta-dot">·</span><span class="muted">GNU C++17</span></div><h1>${escape(page.title)}</h1><p>${escape(page.summary)}</p></div><button class="btn mark-btn ${learned.has(pageNumber)?'active':'primary'}" id="mark-learned" aria-pressed="${learned.has(pageNumber)}">${learned.has(pageNumber)?'✓ Learned':'Mark as learned'}</button></div><nav class="tabs" aria-label="Lesson sections">${[['learn','Reference & explanation',page.notes.length],['visual','Visualizations',page.traces.length],['practice','Practice',3]].map(([key,label,count])=>`<a class="tab ${tabName===key?'active':''}" href="#page-${numberLabel(pageNumber)}/${key}" ${tabName===key?'aria-current="page"':''}>${label}${count?`<span class="tab-count">${count}</span>`:''}</a>`).join('')}</nav>${tabName==='visual'?`<div id="visual-panel">${renderVisual(page)}</div>`:tabName==='practice'?renderPractice(page):renderLearn(page)}${footer(page)}`;
  renderSidebar();updateProgress();
  const selected=document.querySelector('.chapter-item.active');
  const sidebar=document.querySelector('.side-scroll');
  if(selected&&selected.offsetParent!==null){
    const a=selected.getBoundingClientRect(),b=sidebar.getBoundingClientRect();
    if(a.bottom>b.bottom)sidebar.scrollTop+=a.bottom-b.bottom+12;
    if(a.top<b.top)sidebar.scrollTop-=b.top-a.top+12;
  }
  if(tabName==='visual')showFrame(0);window.scrollTo({top:0,behavior:'instant'});
}
function toggleSidebar(){
  const layout=$('layout');
  if(mobile()){const open=layout.classList.toggle('mobile-open');$('sidebar-toggle').setAttribute('aria-expanded',open);$('scrim').hidden=!open;}
  else{const closed=layout.classList.toggle('collapsed');$('sidebar-toggle').setAttribute('aria-expanded',!closed);writeState('trd-sidebar-collapsed',closed);}
}
function closeMobile(){if(mobile()){$('layout').classList.remove('mobile-open');$('sidebar-toggle').setAttribute('aria-expanded','false');$('scrim').hidden=true;}}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();$('main').focus();$('main').scrollIntoView({block:'start'});});
$('sidebar-toggle').addEventListener('click',toggleSidebar);$('scrim').addEventListener('click',closeMobile);
if(readState('trd-sidebar-collapsed',false))$('layout').classList.add('collapsed');
function updateSidebarAria(){$('sidebar-toggle').setAttribute('aria-expanded',mobile()?$('layout').classList.contains('mobile-open'):!$('layout').classList.contains('collapsed'));if(!mobile())$('layout').classList.remove('mobile-open');}
window.addEventListener('resize',updateSidebarAria);updateSidebarAria();
$('search').addEventListener('input',renderSidebar);
$('chapters').addEventListener('click',e=>{
  const button=e.target.closest('[data-group]');if(button){const i=+button.dataset.group;if(collapsedGroups.has(i))collapsedGroups.delete(i);else collapsedGroups.add(i);writeState('trd-groups-v1',[...collapsedGroups]);renderSidebar();return;}
  if(e.target.closest('[data-page]'))closeMobile();
});
$('lesson').addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button)return;
  if(button.id==='mark-learned'){
    if(learned.has(pageNumber))learned.delete(pageNumber);else learned.add(pageNumber);
    writeState('trd-learned-v1',[...learned]);button.textContent=learned.has(pageNumber)?'✓ Learned':'Mark as learned';button.classList.toggle('active',learned.has(pageNumber));button.classList.toggle('primary',!learned.has(pageNumber));button.setAttribute('aria-pressed',learned.has(pageNumber));renderSidebar();updateProgress();
  }else if(button.dataset.copy==='reference')copyText(referenceCode(pageNumber));
  else if(button.dataset.copy==='program')copyText(fullProgram(pageNumber,pages[pageNumber-1].problems[+button.dataset.problemId]));
  else if(button.dataset.check!==undefined){const article=button.closest('.practice-card');const val=article.querySelector('textarea').value.trim();const expect=pages[pageNumber-1].problems[+button.dataset.check].output;const normalize=s=>s.trim().split(/\s+/).filter(Boolean).join(' ');const feedback=article.querySelector('.check-feedback');const ok=normalize(val)===normalize(expect);feedback.textContent=ok?'Correct! Your predicted sample output matches.':'The output differs. Review the sample and try again.';feedback.className=`check-feedback ${ok?'correct':'incorrect'}`;}
  else if(button.dataset.trace!==undefined){switchTrace(+button.dataset.trace);}
  else if(button.id==='frame-reset'){stopPlay();showFrame(0);}
  else if(button.id==='frame-prev'){stopPlay();showFrame(frameIndex-1);}else if(button.id==='frame-next'){stopPlay();showFrame(frameIndex+1);}else if(button.id==='frame-play')togglePlay();
});
$('lesson').addEventListener('change',e=>{const target=e.target;if(target.id==='frame-speed'){playbackSpeed=+target.value;if(timer){stopPlay();togglePlay();}}else if(target.dataset.solved){if(target.checked)solved.add(target.dataset.solved);else solved.delete(target.dataset.solved);writeState('trd-solved-v1',[...solved]);updateProgress();}});
$('lesson').addEventListener('input',e=>{if(e.target.id==='frame-slider'){stopPlay();showFrame(+e.target.value);}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeMobile();
  if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();if(mobile()&&!$('layout').classList.contains('mobile-open'))toggleSidebar();else if(!mobile()&&$('layout').classList.contains('collapsed'))toggleSidebar();$('search').focus();}
});
window.addEventListener('hashchange',render);render();
}
