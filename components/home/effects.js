// Animations de la page d'accueil : des curseurs « construisent » la page,
// puis barre de progression, parallaxe, boutons magnétiques et cartes inclinées.
export function startEffects(root) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cleanups = [];

  const ghost = root.querySelector('.ghost');
  const onScroll = () => {
    if (!calm && ghost) ghost.style.transform = 'translate(' + -scrollY * 0.25 + 'px,' + scrollY * 0.35 + 'px)';
  };
  addEventListener('scroll', onScroll, { passive: true });
  cleanups.push(() => removeEventListener('scroll', onScroll));

  if (!calm && matchMedia('(hover:hover)').matches) {
    const move = (selector, apply, props) => root.querySelectorAll(selector).forEach((el) => {
      el.onpointermove = (e) => {
        const r = el.getBoundingClientRect();
        apply(el, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      };
      el.onpointerleave = () => props.forEach((p) => el.style.removeProperty(p));
    });
    move('.btn', (el, x, y) => { el.style.setProperty('--mx', x * 14 + 'px'); el.style.setProperty('--my', y * 10 + 'px'); }, ['--mx', '--my']);
    move('.card', (el, x, y) => { el.style.setProperty('--ry', x * 9 + 'deg'); el.style.setProperty('--rx', -y * 9 + 'deg'); }, ['--rx', '--ry']);
  }

  cleanups.push(startCursors(root, calm));
  return () => cleanups.forEach((f) => f());
}

let played = false;

function startCursors(root, calm) {
  const bootNode = document.getElementById('boot');
  if (calm || played || !Element.prototype.animate) {
    bootNode?.setAttribute('hidden', '');
    return () => {};
  }
  bootNode?.removeAttribute('hidden');
const els=[...root.querySelectorAll('.ghost,.hi>*,.photo,.k,h2,.f,.card .shot,.card .meta,.card p,.card ul,.card .code,.quote,ol li,#contact p,#contact .two>div>.btn,form label,form input,form textarea,form>.btn,form small,footer .w')].filter(e=>!e.matches('ul:empty'));
els.forEach(e=>e.dataset.b='');document.documentElement.classList.add('bld');
const lay=document.body.appendChild(Object.assign(document.createElement('div'),{id:'lay'}));
const make=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const boot=document.getElementById('boot');
const hud=document.body.appendChild(make('<div id="hud"><span></span><button type="button">Passer</button></div>'));
const N=innerWidth<760?5:11,COL=['#ff4d5e','#4db4ff','#ffffff','#ffc857','#6ee7a0'];
const agents=[...Array(N)].map((_,i)=>{const c=make(`<svg class="cur" viewBox="0 0 24 24"><path d="M3 2l18 9-8 2-4 8z" fill="${COL[i%5]}" stroke="#0b0d17" stroke-width="1.5"/></svg>`);lay.appendChild(c);return{c,x:innerWidth/2,y:innerHeight/2,busy:true}});
const go=(a,x,y,ms)=>{const from=`translate(${a.x}px,${a.y}px)`,to=`translate(${x}px,${y}px)`;a.x=x;a.y=y;a.c.style.transform=to;a.c.style.opacity=1;return a.c.animate([{transform:from},{transform:to}],{duration:ms,easing:'cubic-bezier(.6,0,.2,1)'}).finished};
const queue=[],seen=new Set();let done=0,off=false;
const show=e=>{if(!e.hasAttribute('data-on')){e.setAttribute('data-on','');done++;hud.firstChild.textContent=`${N} curseurs · ${done}/${els.length} éléments`}};
const rest=a=>{clearTimeout(a.t);a.t=setTimeout(()=>{if(!a.busy)a.c.style.opacity=0;if(agents.every(x=>!x.busy)&&!queue.length)hud.hidden=true},900)};
async function work(a){
  if(a.busy||off)return;a.busy=true;clearTimeout(a.t);
  while(queue.length&&!off){
    const e=queue.shift(),r=e.getBoundingClientRect();
    if(r.bottom<0||!r.width){show(e);continue}
    hud.hidden=false;
    const x=Math.max(0,r.left),y=r.top+scrollY,w=Math.min(r.width,innerWidth-x),h=r.height;
    await go(a,x,y,260+Math.random()*180);
    const s=lay.appendChild(make('<div class="sel"></div>'));s.style.left=x+'px';s.style.top=y+'px';
    const grow=s.animate([{width:0,height:0},{width:w+'px',height:h+'px'}],{duration:300,fill:'forwards',easing:'ease-out'});
    await Promise.all([go(a,x+w,y+h,300),grow.finished]);
    show(e);s.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished.then(()=>s.remove());
  }
  a.busy=false;rest(a);
}
const io=new IntersectionObserver(list=>{list.forEach(n=>{if(n.isIntersecting&&!seen.has(n.target)){seen.add(n.target);io.unobserve(n.target);queue.push(n.target)}});agents.forEach(work)});
function skip(){off=true;els.forEach(show);io.disconnect();lay.remove();boot?.setAttribute('hidden','');hud.remove();document.querySelectorAll('.gl').forEach(x=>x.remove())}
hud.querySelector('button').onclick=skip;
const onKey=e=>{if(e.key==='Escape')skip()};addEventListener('keydown',onKey);
(async()=>{
  hud.firstChild.textContent='Analyse de la page…';
  const cx=innerWidth/2,cy=scrollY+innerHeight/2;
  agents.forEach((a,i)=>{a.x=i%2?innerWidth+40:-40;a.y=cy+(i-N/2)*40});
  await Promise.all(agents.map((a,i)=>go(a,cx+Math.cos(i/N*6.28)*90,cy+Math.sin(i/N*6.28)*70,650)));
  await Promise.all(agents.map((a,i)=>go(a,innerWidth*(.05+.85*((i*7)%N)/N),scrollY+innerHeight*(.08+.8*((i*3)%N)/N),550)));
  if(off)return;
  [['left:7%;top:0;width:1px;height:100%'],['left:0;top:76px;height:1px;width:100%']].forEach(([c])=>{const g=document.body.appendChild(make('<div class="gl"></div>'));g.style.cssText=c;g.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],4000).finished.then(()=>g.remove())});
  if(boot){boot.style.opacity='0';boot.style.pointerEvents='none';}
  agents.forEach(a=>a.busy=false);
  els.forEach(e=>io.observe(e));
  played=true;
})();

  return () => {
    off = true;
    io.disconnect();
    removeEventListener('keydown', onKey);
    lay.remove();
    hud.remove();
    document.querySelectorAll('.gl').forEach((x) => x.remove());
    document.documentElement.classList.remove('bld');
    els.forEach((e) => { e.removeAttribute('data-b'); e.removeAttribute('data-on'); });
  };
}
