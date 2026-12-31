const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<900,TAU=Math.PI*2;
const wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));
const once=(el,fn,th=.3)=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:th});o.observe(el)};
let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647,disc=(x,y,r)=>{const a=R()*TAU,q=r*Math.sqrt(R());return[x+Math.cos(a)*q,y+Math.sin(a)*q]};
// A canvas sized to its box. Returns [context, width, height].
const fit=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(!w)return null;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]};
// Runs only while the canvas is on screen.
const loop=(c,f)=>{let on=false;if(still){const d=()=>{const a=fit(c);if(a)f(...a,3.4)};new ResizeObserver(d).observe(c);return}
const r=t=>{if(!on)return;const a=fit(c);if(a)f(...a,t/1000);requestAnimationFrame(r)};new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(r)}else if(!v)on=false}).observe(c)};
const sized=(c,f)=>new ResizeObserver(()=>{const a=fit(c);if(a)f(...a)}).observe(c);

// Weekday
const clock=h=>{const m=Math.round(h*60),H=Math.floor(m/60);return(H%12||12)+':'+String(m%60).padStart(2,'0')+(H<12?' AM':' PM')};
$('day').innerHTML=DAY.map(d=>`<li><time>${clock(d[0])}</time><div><b>${d[1]}</b><span>${d[2]}</span></div></li>`).join('');
{const q=matchMedia('(min-width:900px)'),s=()=>document.querySelectorAll('.fold').forEach(f=>{f.open=q.matches});s();q.addEventListener('change',s)}

// The line: every dot is a simulated round
{const S=[];for(let n=77;n<=112;n++)S.push(n);const tot=S.reduce((a,n)=>a+(H[n]||0),0),top=Math.max(...Object.values(H));let each=1;
const draw=()=>{const a=fit($('rounds'));if(!a)return;const[g,w,h]=a,n=+$('line').value,cw=w/S.length;each=w<560?4:1;const per=Math.max(2,Math.floor((cw-1.5)/(each>1?2.7:2.1))),step=(cw-1.5)/per,rows=Math.ceil(top/each/per),sy=Math.min(step*1.15,(h-4)/rows),r=Math.min(step,sy)*.78;S.forEach((s,i)=>{g.fillStyle=s<=n?'#fff':'#6e6e6e';const c=Math.ceil((H[s]||0)/each);for(let j=0;j<c;j++)g.fillRect(i*cw+.75+j%per*step,h-2-(Math.floor(j/per)+1)*sy,r,r)});g.fillStyle='#fff';g.fillRect((n-76)*cw-.5,0,1,h);$('scale').textContent=(each>1?'Each dot is four simulated rounds.':'Each dot is one simulated round.')};
const say=()=>{const n=+$('line').value,y=S.reduce((a,x)=>a+(x<=n?H[x]||0:0),0),p=y/tot;const c=Math.min(99,Math.max(1,Math.round(p*100))),B=document.querySelectorAll('.mk button'),no=B[1].getAttribute('aria-pressed')==='true',q=no?100-c:c;$('my').textContent=c+'¢';$('mn').textContent=100-c+'¢';$('mq').textContent=`Will our test golfer shoot ${n} or better at Pebble Beach?`;$('lv').textContent=n+' or better';$('ans').innerHTML=`<b>$10 on ${no?'No':'Yes'} pays $${(1000/q).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}</b> if he ${no?'doesn’t':'does'}. He shot ${n} or better in ${y.toLocaleString('en-US')} of ${tot.toLocaleString('en-US')} simulated rounds.`;draw()};$('line').addEventListener('input',say);document.querySelectorAll('.mk button').forEach((b,i,B)=>b.addEventListener('click',()=>{B.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));say()}));say();new ResizeObserver(draw).observe($('rounds'))}

// Caddy and flights
const F=(w,s)=>w+' '+s+'px Geist,Arial';
loop($('shot'),(g,w,h,t)=>{const u=t%6.5,b=h-26,x0=12,x1=w-52;g.strokeStyle=g.fillStyle='#000';g.globalAlpha=.4;g.beginPath();g.moveTo(0,b);g.bezierCurveTo(w*.3,b-16,w*.6,b+14,w,b-6);g.stroke();g.globalAlpha=1;g.beginPath();g.ellipse(x1,b-4,42,7,0,0,7);g.stroke();g.beginPath();g.moveTo(x1,b-6);g.lineTo(x1,b-66);g.lineTo(x1+24,b-57);g.lineTo(x1,b-48);g.fill();g.stroke();
CL.forEach(([k,v],i)=>{const a=Math.max(0,Math.min(1,(u-i*.55)*3));if(!a)return;g.globalAlpha=a*.68;g.font=F(500,16);g.fillText(k,0,18+i*27);g.globalAlpha=a;g.font=F(i===3?700:500,16);g.fillText(v,112,18+i*27)});g.globalAlpha=1;
const q=Math.max(0,Math.min(1,(u-2.5)/2)),pt=f=>[x0+(x1-8-x0)*f,b-4-Math.sin(Math.PI*f)*(h*.46)*(1-.15*f)];for(let i=0;i<=q*46;i++){const p=pt(i/46);g.beginPath();g.arc(p[0],p[1],1.3,0,7);g.fill()}const p=pt(q);g.beginPath();g.arc(p[0],p[1],5,0,7);g.fill()});
sized($('fly'),(g,w,h)=>{const half=w/2-14,s=Math.min(half/10,23);g.strokeStyle='#8a8a8a';g.fillStyle='#000';[['6 AM',10],['8 PM',31]].forEach(([k,n],c)=>{const ox=c*(half+28);for(let i=0;i<100;i++){const x=ox+i%10*s,y=36+Math.floor(i/10)*s;(i*37+11)%100<n?g.fillRect(x,y,s-4,s-4):g.strokeRect(x+.5,y+.5,s-5,s-5)}g.font=F(600,19);g.fillText(k+', '+n+'% late',ox,20)})});

// Sorting work

// Documents
{const D={paper:['Roger Scruton’s On Human Nature, 2021',Array.from({length:11},(_,i)=>`img/paper-${String(i+1).padStart(2,'0')}.webp`)],caddy:['Caddy.AI, from the 2025 pitch',['img/caddy.webp']],outline:['What the Builders Are Telling Us, outline',[]],flights:['Flight delays, selected slides',[1,2,4,3].map(i=>`img/flights-${i}.webp`)],guardian:['Guardian AI, selected slides',[3,4,7].map(i=>`img/guardian-${i}.webp`)]},d=$('doc');document.querySelectorAll('[data-doc]').forEach(b=>b.addEventListener('click',()=>{const[t,p]=D[b.dataset.doc];$('dt').textContent=t;$('pages').innerHTML=p.map((s,i)=>`<img src="${s}" alt="Page ${i+1} of ${p.length}">`).join('');if(b.dataset.doc==='outline')$('pages').append($('outline').content.cloneNode(true));d.showModal();document.documentElement.style.overflow='hidden';d.scrollTop=0}));d.addEventListener('close',()=>{document.documentElement.style.overflow=''});$('close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})}

// Three layers
{const B=document.querySelectorAll('[data-l]'),L=l=>B.forEach(b=>b.classList.toggle('on',b.dataset.l===l));B.forEach(b=>b.addEventListener('click',()=>L(b.dataset.l)));L('0')}
// The menu follows along, folds redraw when opened, and links land in the right place
{document.querySelectorAll('[data-o]').forEach(d=>d.open=true);const mm=$('mm'),mb=$('mb'),menu=o=>{mm.hidden=!o;mb.textContent=o?'Close':'Menu';mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};window.menuShut=()=>{if(!mm.hidden)menu(false)};mb.addEventListener('click',()=>{const o=mm.hidden;menu(o);o?popOpen():popShut()});mm.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});$('bar').firstElementChild.firstElementChild.addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&!mm.hidden){menu(false);popShut();mb.focus()}});const A=[...mm.querySelectorAll('a[href^="#"]')],T=A.map(a=>document.querySelector(a.hash));let was=-2,tick=0;
const mark=()=>{tick=0;let k=-1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<innerHeight*.4)k=i});if(scrollY>20&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=A.length-1;if(k===was)return;was=k;A.forEach((a,i)=>{a.classList.toggle('on',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});$('bs').textContent=k<0?'':A[k].firstElementChild.textContent};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(mark)},{passive:true});addEventListener('resize',mark);mark();
document.querySelectorAll('.fold').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)dispatchEvent(new Event('resize'))}));
const h=location.hash.slice(1),e=h&&document.getElementById(h);if(e){for(let d=e.closest('details');d;d=d.parentElement.closest('details'))d.open=true;let on=true;const off=()=>{on=false},to=()=>{if(on)e.scrollIntoView({behavior:'instant'})};['wheel','touchstart','keydown','pointerdown'].forEach(k=>addEventListener(k,off,{once:true,passive:true}));const o=new ResizeObserver(to);o.observe(document.body);addEventListener('load',to);setTimeout(()=>{to();off();o.disconnect()},2500)}}
// A link to something folded opens it first
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&document.querySelector(a.hash);if(t&&t.matches('details'))t.open=true});
