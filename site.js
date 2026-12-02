(()=>{const $=(s,r=document)=>r.querySelector(s),root=document.documentElement,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#th').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('void-theme',t)}catch(e){}};
$('#bg').onclick=e=>{const o=$('#nv').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
// Cursor reticle (fine pointers only)
if(matchMedia('(pointer:fine)').matches&&!red){const r=document.createElement('div');r.className='ret';r.setAttribute('aria-hidden','true');document.body.append(r);
addEventListener('pointermove',e=>{r.classList.add('on');r.style.transform=`translate(${e.clientX-r.offsetWidth/2}px,${e.clientY-r.offsetHeight/2}px)`;r.classList.toggle('hv',!!e.target.closest('a,button,input'))});document.addEventListener('pointerleave',()=>r.classList.remove('on'))}
// Hero starfield
const hero=$('#hero');if(hero){const c=$('canvas',hero),x=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),hx=$('#hx');let W,H,S=[],m={x:-999,y:-999},raf;
const draw=t=>{x.fillStyle='#090B10';x.fillRect(0,0,W,H);for(const s of S){const dx=s.x-m.x,dy=s.y-m.y,d=Math.hypot(dx,dy)+1,k=70*Math.exp(-d/150);x.globalAlpha=red?.6:.4+.4*Math.sin(t/1400*s.v+s.p);x.fillStyle='#E7EAF0';x.fillRect(s.x+dx/d*k,s.y+dy/d*k,s.r,s.r)}x.globalAlpha=1;if(m.x>0){x.strokeStyle='rgba(138,164,255,.3)';x.beginPath();x.arc(m.x,m.y,26,0,6.3);x.stroke()}};
const rs=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);S=Array.from({length:Math.round(W*H/5500)},()=>({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.1,p:Math.random()*6.3,v:.3+Math.random()}));draw(0)};
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
const loop=t=>{if(vis)draw(t);raf=requestAnimationFrame(loop)};
hero.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top;hx.textContent=`pointer x ${(m.x/W).toFixed(2)} y ${(m.y/H).toFixed(2)}`;if(red)draw(0)});
hero.addEventListener('pointerleave',()=>{m.x=-999;if(red)draw(0)});addEventListener('resize',rs);rs();if(!red)raf=requestAnimationFrame(loop)}
// Journal search + filter (also reads ?cat= and #search)
const sb=$('#search');if(sb){let cat='All';const L=[...document.querySelectorAll('#lst article')],ch=[...document.querySelectorAll('.chip')];
const f=()=>{const k=sb.value.trim().toLowerCase();let n=0;L.forEach(a=>{const ok=(cat==='All'||a.dataset.cat===cat)&&(!k||a.dataset.s.includes(k));a.hidden=!ok;n+=ok});$('#cnt').textContent=`${n} of ${L.length} articles`;$('#none').hidden=n>0};
ch.forEach(b=>b.onclick=()=>{cat=b.textContent;ch.forEach(x=>x.setAttribute('aria-pressed',x===b));f()});sb.oninput=f;
const q=new URLSearchParams(location.search).get('cat'),b=ch.find(x=>x.textContent===q);if(b)b.click();else f();if(location.hash==='#search')sb.focus()}
// Reading progress
const rp=$('.rp');if(rp){const i=$('i',rp),l=$('span',rp),h=rp.clientHeight,u=()=>{const d=document.documentElement,p=Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight));i.style.top=`${p*(h-7)}px`;l.style.top=`${p*(h-14)}px`;l.textContent=Math.round(p*100)+'%'};addEventListener('scroll',u,{passive:true});u()}
// Share
const sh=$('#sh');if(sh)sh.onclick=async()=>{const s=$('#shs'),u=location.href;try{if(navigator.share){await navigator.share({title:sh.dataset.title,url:u});return}await navigator.clipboard.writeText(u);s.textContent='Link copied.'}catch(e){s.textContent='Copy the link from the address bar.'}};
// Newsletter (demo until connected)
const nf=$('#nf');if(nf)nf.onsubmit=e=>{e.preventDefault();const i=$('#em'),s=$('#st');if(!i.value||!i.checkValidity()){s.textContent='Enter a valid email address.';i.focus();return}s.textContent='Demo only: nothing was sent or saved. Connect a free service such as Buttondown or Formspree to make this live.'};
})();
