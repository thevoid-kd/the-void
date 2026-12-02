(()=>{const $=s=>document.querySelector(s),c=$('#sim'),x=c.getContext('2d'),MU=4*Math.PI**2,KMS=4.74047,red=matchMedia('(prefers-reduced-motion:reduce)').matches,vs=$('#v'),tsl=$('#ts');
let p,tr,t,run=!red,last=0;
function reset(){const k=+vs.value;p={x:1,y:0,vx:0,vy:k*2*Math.PI};tr=[];t=0;$('#vl').textContent=k.toFixed(2)+' × circular ('+(k*2*Math.PI*KMS).toFixed(1)+' km/s)';draw()}
function acc(){const r=Math.hypot(p.x,p.y),k=-MU/(r*r*r);return[k*p.x,k*p.y]}
function step(h){let a=acc();p.vx+=a[0]*h/2;p.vy+=a[1]*h/2;p.x+=p.vx*h;p.y+=p.vy*h;a=acc();p.vx+=a[0]*h/2;p.vy+=a[1]*h/2}
function draw(){const W=c.width,S=W/2/3,X=u=>W/2+u*S,Y=u=>W/2-u*S;x.fillStyle='#090B10';x.fillRect(0,0,W,W);x.strokeStyle='rgba(184,192,204,.3)';x.setLineDash([4,6]);x.beginPath();x.arc(W/2,W/2,S,0,6.3);x.stroke();x.setLineDash([]);
x.strokeStyle='rgba(138,164,255,.55)';x.beginPath();tr.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.stroke();
x.fillStyle='#E7EAF0';x.beginPath();x.arc(W/2,W/2,9,0,6.3);x.fill();x.fillStyle='#8AA4FF';x.beginPath();x.arc(X(p.x),Y(p.y),6,0,6.3);x.fill();
const r=Math.hypot(p.x,p.y),v=Math.hypot(p.vx,p.vy),en=v*v/2-MU/r,h=p.x*p.vy-p.y*p.vx,bound=en<0,a=bound?-MU/(2*en):NaN,e=Math.sqrt(Math.max(0,1+2*en*h*h/(MU*MU)));
$('#o1').textContent=t.toFixed(2)+' yr';$('#o2').textContent=r.toFixed(2)+' AU';$('#o3').textContent=(v*KMS).toFixed(1)+' km/s';$('#o4').textContent=bound?a.toFixed(2)+' AU':'unbound';$('#o5').textContent=e.toFixed(2);$('#o6').textContent=bound?Math.pow(a,1.5).toFixed(2)+' yr (T² = a³)':'none';$('#o7').textContent=bound?(r<.05?'falling into the Sun':'bound orbit'):'escaping';$('#tl').textContent=tsl.value+' yr per second'}
function loop(ts){const dt=Math.min((ts-last)/1000,.05);last=ts;if(run){const yrs=dt*(+tsl.value),n=Math.max(1,Math.ceil(yrs/.001)),h=yrs/n;for(let i=0;i<n;i++)step(h);t+=yrs;if(Math.hypot(p.x,p.y)<12)tr.push([p.x,p.y]);if(tr.length>2500)tr.shift()}draw();requestAnimationFrame(loop)}
vs.oninput=reset;tsl.oninput=draw;$('#rs').onclick=reset;$('#pz').textContent=run?'Pause':'Play';$('#pz').onclick=e=>{run=!run;e.target.textContent=run?'Pause':'Play'};
reset();last=performance.now();requestAnimationFrame(loop)})();
