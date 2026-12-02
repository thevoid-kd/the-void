(()=>{const $=s=>document.querySelector(s),D=JSON.parse($('#ev').textContent),AGE=D.age,RY=D.refYear,YS=365*86400,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],ML=[31,28,31,30,31,30,31,31,30,31,30,31],CF={E:'Established',S:'Well supported',D:'Debated',H:'Hypothesis',O:'Open question'};
const CUM=ML.reduce((a,m)=>(a.push(a[a.length-1]+m),a),[0]);
const ev=D.events.map((o,i)=>({...o,i,u:o.u||0,E:o.e!==undefined?o.e:AGE-(o.y!==undefined?RY-o.y:o.t)})).sort((a,b)=>a.E-b.E||a.i-b.i);ev.forEach((o,k)=>o.k=k);
const num=(n,d=1)=>n.toLocaleString('en-GB',{maximumFractionDigits:d}),short=n=>n>=1e9?num(n/1e9,3)+' billion':n>=1e6?num(n/1e6,2)+' million':num(Math.round(n),0),ago=t=>t<1?'today':short(t)+' years ago',p2=n=>String(n).padStart(2,'0');
function cosmic(E){const s=Math.min(YS,Math.max(0,E/AGE*YS));if(s>=YS)return{t:'December 31, 24:00:00',s,m:11};let d=Math.floor(s/86400),r=s-d*86400,m=0;while(d>=ML[m]){d-=ML[m];m++}const dec=r<60||YS-s<60?3:0,se=(r%60).toFixed(dec).padStart(dec?6:2,'0');return{t:`${MN[m]} ${d+1}, ${p2(Math.floor(r/3600))}:${p2(Math.floor(r%3600/60))}:${se}`,s,m}}
const csec=s=>s>=86400?num(s/86400)+' cosmic days':s>=3600?num(s/3600)+' cosmic hours':s>=60?num(s/60)+' cosmic minutes':num(s,2)+' cosmic seconds';
const when=o=>(o.y!==undefined?(o.y<0?-o.y+' BCE':o.y+' CE')+', ':'')+(o.a||ago(AGE-o.E)+(o.u?` (±${short(o.u)} years)`:''));
const ERA=[[12.8e9,'Early universe and first galaxies','#8B5CF6'],[4.6e9,'Galaxies and stellar generations','#60A5FA'],[5.39e8,'Solar System, Earth and early life','#A5F3FC'],[6.6e7,'Animals, plants and dinosaurs','#34D399'],[7e6,'Age of mammals','#FDE68A'],[1.2e4,'Human evolution','#F59E0B'],[0,'Civilization','#F3F4F6']];
const era=E=>{const t=AGE-E;return ERA.find(e=>t>e[0])||ERA[6]};
const dialSVG=h=>`<circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-opacity=".35"/>`+CUM.slice(0,12).map((c,i)=>{const a=c/365*6.2832-1.5708,m=(c+ML[i]/2)/365*6.2832-1.5708;return`<line x1="${100+78*Math.cos(a)}" y1="${100+78*Math.sin(a)}" x2="${100+90*Math.cos(a)}" y2="${100+90*Math.sin(a)}" stroke="currentColor" stroke-opacity=".5"/><text x="${100+68*Math.cos(m)}" y="${100+68*Math.sin(m)+2.5}" text-anchor="middle">${MN[i][0]}</text>`}).join('')+`<line class="hand" x1="100" y1="100" x2="100" y2="22" transform="rotate(${h} 100 100)"/><circle cx="100" cy="100" r="3" fill="#FDE68A"/>`;
$('#hd').innerHTML=dialSVG(360);$('#dl').innerHTML=dialSVG(0);const hand=$('#dl .hand');
// hero galaxy
{const c=$('#gx'),x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let W,H,P=[],vis=true;
const draw=t=>{x.fillStyle='#050509';x.fillRect(0,0,W,H);const cx=W*.7,cy=H*.5,R=Math.min(W,H)*1.1,rot=red?0:t/70000;for(const p of P){const a=p.a+rot;x.globalAlpha=.15+.6*p.z*(1-p.r);x.fillStyle=p.z>.9?'#FDE68A':p.z>.5?'#A5F3FC':'#8B5CF6';x.fillRect(cx+Math.cos(a)*p.r*R,cy+Math.sin(a)*p.r*R*.42,1.3,1.3)}x.globalAlpha=1};
const rs=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);P=Array.from({length:900},(_,i)=>{const r=Math.pow(Math.random(),.6)*.5;return{r,a:r*9+(i%2)*Math.PI+(Math.random()-.5)*.6,z:Math.random()}});draw(0)};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);addEventListener('resize',rs);rs();if(!red){const L=t=>{if(vis)draw(t);requestAnimationFrame(L)};requestAnimationFrame(L)}}
// state
const W=[AGE,4e9,5e8,5e7,1e5,5e3,500],ZN=['Entire universe (13.8 billion years)','Billions of years','Hundreds of millions of years','Millions of years','Thousands of years','Historical years','Final cosmic seconds'];
const sl=$('#sl'),zm=$('#zm');let cur=0,zi=0,wl=0,wh=AGE,sel=ev[0],playing=false,last=0,speed=1;
zm.innerHTML=ZN.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
function setWin(){const w=W[zi];let lo=cur-w/2,hi=cur+w/2;if(lo<0){hi-=lo;lo=0}if(hi>AGE){lo-=hi-AGE;hi=AGE}wl=Math.max(0,lo);wh=hi;sl.min=wl;sl.max=wh;sl.step=(wh-wl)/4000;track()}
function track(){$('#tk').innerHTML=ev.filter(o=>o.E>=wl&&o.E<=wh).map(o=>`<button class="mk${o===sel?' on':''}" style="left:${(o.E-wl)/(wh-wl)*100}%" data-k="${o.k}" title="${o.n.replace(/"/g,'')}" aria-label="${o.n.replace(/"/g,'')}"></button>`).join('');$('#wl').textContent=`Visible window: ${ago(AGE-wl)} to ${ago(AGE-wh)}`}
function update(){sl.value=cur;const c=cosmic(cur),e=era(cur);$('#era').textContent='Era: '+e[1];$('#cd').textContent=c.t;$('#ag').textContent=`Actual time: ${ago(AGE-cur)}. Reference: ${D.refDate}, age ${short(AGE)} years.`;$('#ins').style.setProperty('--era',e[2]);hand.setAttribute('transform',`rotate(${cur/AGE*360} 100 100)`);document.querySelectorAll('.mk').forEach(m=>m.classList.toggle('on',+m.dataset.k===sel.k))}
function show(o){const g=x=>x.g.split(' '),rel=ev.filter(x=>x!==o&&g(x).some(t=>g(o).includes(t))).sort((a,b)=>Math.abs(a.E-o.E)-Math.abs(b.E-o.E)).slice(0,3),pv=ev[o.k-1],nx=ev[o.k+1],c=cosmic(o.E),lk=x=>`<button class="lk" data-k="${x.k}">${x.n}</button>`;
$('#det').innerHTML=`<p class="mono"><span class="cf cf-${o.c}">${CF[o.c]}</span> ${g(o).join(', ')}</p><h3>${o.n}</h3><dl><dt>Age</dt><dd>${when(o)}</dd><dt>Cosmic date</dt><dd>${c.t}</dd><dt>Before the end</dt><dd>${csec(YS-c.s)}</dd></dl><p>${o.x}</p><p><b>Why it matters.</b> ${o.w}</p><p class="mono">Previous milestone here: ${pv?lk(pv)+' ('+short(o.E-pv.E)+' years earlier)':'none (this is the first)'}. Next: ${nx?lk(nx)+' ('+short(nx.E-o.E)+' years later)':'none (this is the latest)'}. The database is a selection, not every event. Related: ${rel.map(lk).join(', ')||'none'}.</p><p class="mono">Sources (institutional starting points; confirm specifics before citing): ${o.r.map(k=>`<a href="${D.refs[k][1]}" rel="noopener">${D.refs[k][0]}</a>`).join('; ')}</p>`}
function choose(o,focus){sel=o;cur=o.E;if(cur<wl||cur>wh)setWin();else track();update();show(o);if(focus){$('#calendar').scrollIntoView({behavior:red?'auto':'smooth'});$('#det').focus({preventScroll:true})}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)choose(ev[+b.dataset.k],true)});
sl.oninput=()=>{cur=+sl.value;const tol=(wh-wl)*.004;let o=ev[0];for(const x of ev)if(x.E<=cur+tol)o=x;if(o!==sel){sel=o;show(o)}update()};
zm.onchange=()=>{zi=+zm.value;setWin();update()};
$('#sp').onchange=e=>speed=+e.target.value;
$('#nx').onclick=()=>choose(ev[Math.min(ev.length-1,sel.k+1)],false);$('#pv').onclick=()=>choose(ev[Math.max(0,sel.k-1)],false);
function stop(){playing=false;$('#pl').textContent='Play'}
function tick(ts){if(!playing)return;const dt=Math.min((ts-last)/1000,.1);last=ts;cur=Math.min(AGE,cur+(wh-wl)/30*speed*dt);if(cur>wh)setWin();sl.oninput();if(cur>=AGE){stop();return}requestAnimationFrame(tick)}
$('#pl').onclick=()=>{if(playing){stop();return}if(cur>=AGE){cur=0;setWin()}playing=true;$('#pl').textContent='Pause';last=performance.now();requestAnimationFrame(tick)};
// converter
function conv(){const t=parseFloat($('#cy').value.replace(/,/g,'')),o=$('#co');if(!isFinite(t)||t<0||t>AGE){o.innerHTML=`<dt>Error</dt><dd>Enter a number from 0 to ${num(AGE,0)} (years ago).</dd>`;return}const c=cosmic(AGE-t);o.innerHTML=`<dt>Cosmic date</dt><dd>${c.t}</dd><dt>Month</dt><dd>${MN[c.m]} (day ${c.t.split(' ')[1].replace(',','')})</dd><dt>Position</dt><dd>${num((AGE-t)/AGE*100,6)}% of the way through the year</dd><dt>Before the end</dt><dd>${csec(YS-c.s)}</dd>`}
$('#cb').onclick=conv;$('#cy').onkeydown=e=>{if(e.key==='Enter')conv()};conv();
// compare
const opts=ev.map(o=>`<option value="${o.k}">${o.n}</option>`).join('');$('#ca').innerHTML=opts;$('#cb2').innerHTML=opts;$('#cb2').value=ev.length-1;
function cmp(){const a=ev[+$('#ca').value],b=ev[+$('#cb2').value],y=Math.abs(b.E-a.E);$('#cp').innerHTML=`<dt>Time between</dt><dd>${short(y)} years (approximate; dates carry uncertainty)</dd><dt>Cosmic time</dt><dd>${csec(y/AGE*YS)}</dd><dt>Earlier event</dt><dd>${(a.E<=b.E?a:b).n}</dd>`}
$('#ca').onchange=cmp;$('#cb2').onchange=cmp;cmp();
$('#ds').onclick=()=>choose(ev[Math.floor(Math.random()*ev.length)],true);
// list + filters
const TG=[['all','All'],['universe','Universe'],['galaxies','Galaxies'],['stars','Stars'],['blackholes','Black holes'],['solar','Solar System'],['earth','Earth'],['geology','Geology'],['evolution','Evolution'],['life','Life'],['dinosaurs','Dinosaurs'],['human','Human evolution'],['civ','Civilization'],['physics','Physics'],['astronomy','Astronomy'],['space','Space exploration']];let tag='all';
$('#chips').innerHTML=TG.map(t=>`<button class="chip" data-t="${t[0]}" aria-pressed="${t[0]==='all'}">${t[1]}</button>`).join('');
function list(){const k=$('#q').value.trim().toLowerCase(),v=ev.filter(o=>(tag==='all'||o.g.split(' ').includes(tag))&&(!k||(o.n+' '+o.x+' '+o.g).toLowerCase().includes(k)));$('#cnt').textContent=v.length?`${v.length} of ${ev.length} events`:'No events match. Clear the search or choose another topic.';$('#lst').innerHTML=v.map(o=>`<li><button data-k="${o.k}"><span><b>${o.n}</b><br><span class="mono">${when(o)}</span></span><span class="mono">${cosmic(o.E).t}</span></button></li>`).join('')}
$('#q').oninput=list;$('#chips').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tag=b.dataset.t;document.querySelectorAll('#chips .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));list()};list();
// months
$('#months').innerHTML=ML.map((d,m)=>{const E0=CUM[m]*86400/YS*AGE,E1=CUM[m+1]*86400/YS*AGE,es=ev.filter(o=>o.E>=E0&&(o.E<E1||(m===11&&o.E<=E1)));return`<details><summary>${MN[m]}<span>${m?'':'Jan 1'}${m?MN[m].slice(0,3)+' 1':''} to ${MN[m].slice(0,3)} ${d}</span></summary><p class="mono">Actual time: ${m?ago(AGE-E0):'the Big Bang'} to ${m<11?ago(AGE-E1):'today'}. Length: ${short(E1-E0)} years. Events in this database: ${es.length}.</p>${es.length?`<ul class="el">${es.map(o=>`<li><button data-k="${o.k}"><b>${o.n}</b><span class="mono">${cosmic(o.E).t}</span></button></li>`).join('')}</ul>`:'<p>No events added for this month yet.</p>'}</details>`}).join('');
// present
$('#nw').innerHTML=[['Age of the universe',AGE,'Big Bang'],['Age of Earth',4.54e9],['Homo sapiens (about)',3.1e5],['Agriculture (about)',11500],['Writing (about)',5300],['First Moon landing',RY-1969]].map(r=>{const t=r[1],c=cosmic(AGE-t),f=t/AGE*100;return`<li style="border-top:1px solid var(--line);padding:.8rem 0"><b>${r[0]}</b>: ${ago(t)}<br><span class="mono">Cosmic date ${c.t}. Last ${csec(t/AGE*YS)} of the year.</span><div class="bar" style="width:${Math.max(.3,f)}%"></div></li>`}).join('');
setWin();update();show(sel);
})();
