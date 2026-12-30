// The portrait is 90,000 points (30,000 on phones). The extras fade out, and 10,000 points that move between five shapes as the page scrolls.
{
const N=10000,M=window.PORTRAIT.length>200000?90000:30000,TAU=Math.PI*2,$=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647,disc=(x,y,r)=>{const a=R()*TAU,q=r*Math.sqrt(R());return[x+Math.cos(a)*q,y+Math.sin(a)*q]};
const S=[0,1,2,3,4].map(()=>new Float32Array(M*2)),travel=new Float32Array(M*4),put=(s,i,p)=>{S[s][2*i]=p[0];S[s][2*i+1]=p[1]},labels=[];
const lab=(s,x,y,t,k)=>labels.push({s,x,y,t,k});
const AG=[['Money','keeps the budget and tells me when I’m off pace.'],['Investing','tracks what I own and what moved.'],['Career','follows my industry and ranks what’s worth reading.'],['Networking','maps who I know and who I should meet.'],['Ventures','watches startups, investors and deadlines.'],['Technology','finds AI news worth my time.'],['Research','collects sources for my paper.'],['Fitness','plans classes and logs my week.'],['Food','plans meals and builds the shopping list.'],['Golf','follows my rounds and handicap.'],['Shopping','learns my taste and hunts for deals.']];
const gid=new Float32Array(M).fill(-1);let hi=-1;
// 0: portrait, sampled ahead of time
const raw=Uint8Array.from(atob(window.PORTRAIT||''),c=>c.charCodeAt(0)),v=new Int16Array(raw.buffer);for(let i=0;i<M*2;i++)S[0][i]=(v[i]||0)/32767*1.2;
// 1: an orchestrator, eleven agents, and messages between them
const ring=k=>{const a=TAU*k/11+Math.PI/2;return[Math.cos(a)*.8,Math.sin(a)*.8]};
for(let i=0;i<N;i++){if(i<2000)put(1,i,disc(0,0,.19));else if(i<8600){gid[i]=i%11;put(1,i,disc(...ring(i%11),.095))}else{const k=i%11;gid[i]=k;const b=(k+[3,4,5][i%3])%11,hub=i%5<3,A=hub?[0,0]:ring(b),B=ring(k);const f=R();put(1,i,[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]);travel.set([A[0],A[1],B[0],B[1]],i*4)}}
lab(1,0,-.27,'Orchestrator');AG.forEach((a,k)=>lab(1,...ring(k),a[0],k));
// 2: real output of the pricing engine: 10,000 rounds, Dan Foster (test golfer), Pebble Beach
const H=window.ROUNDS={77:6,78:3,79:13,80:18,81:42,82:77,83:139,84:248,85:353,86:482,87:597,88:809,89:938,90:981,91:974,92:951,93:814,94:736,95:539,96:382,97:320,98:185,99:127,100:94,101:63,102:41,103:32,104:18,105:4,106:5,107:2,109:4,110:1,111:1,112:1};
{let i=0;const x=n=>(n-92)*.058;for(const k in H)for(let j=0;j<H[k];j++)if(i<N)put(2,i++,[x(+k)+(j%8-3.5)*.0062,-.72+Math.floor(j/8)*.0122]);while(i<N)put(2,i++,[0,-.72]);for(const n of[80,85,91,97,103])lab(2,x(n),-.8,n===91?'91, the middle':n)}
lab(2,0,-.92,'Score for 18 holes. Lower is better.');
// 3: tokens and layers; links only ever look back
{const C=9,L=7,X=c=>-.92+c*1.84/(C-1),Y=l=>-.7+l*1.5/(L-1),links=[];for(let l=0;l<L-1;l++)for(let c=0;c<C;c++)for(let n=0;n<(c?2:1);n++)links.push([n?Math.floor(R()*c):c,c,l]);
for(let i=0;i<N;i++){if(i<4200)put(3,i,disc(X(i%C),Y(Math.floor(i/C)%L),.03));else{const[a,b,l]=links[i%links.length],f=R(),e=f*f*(3-2*f);put(3,i,[X(a)+(X(b)-X(a))*e,Y(l)+(Y(l+1)-Y(l))*f])}}
'The company raised prices because its costs had increased'.split(' ').forEach((w,c)=>lab(3,X(c),-.8,w));}
// 4: an auditorium, one point per seat
{let i=0;const rows=62;while(i<N)for(let r=0;r<rows&&i<N;r++){const q=.34+r*.0232,n=Math.round(q*2.62/.0148);for(let s=0;s<n&&i<N;s++){const a=Math.PI/2-1.31+2.62*s/n,g=(a-Math.PI/2)/1.31;if(Math.abs(Math.abs(g)-.36)<.022||r===24||r===25||r===44)continue;put(4,i++,[Math.cos(a)*q*.6,Math.sin(a)*q*.92-.8])}}lab(4,0,-.72,'Stage')}
// shuffle all but the portrait so points don't travel in blocks
for(let s=1;s<5;s++)for(let i=N-1;i>0;i--){const j=Math.floor(R()*(i+1));for(let k=0;k<2;k++){const t=S[s][2*i+k];S[s][2*i+k]=S[s][2*j+k];S[s][2*j+k]=t}if(s===1){const g=gid[i];gid[i]=gid[j];gid[j]=g}if(s===1)for(let k=0;k<4;k++){const t=travel[4*i+k];travel[4*i+k]=travel[4*j+k];travel[4*j+k]=t}}
// the extra portrait points follow a partner as they fade
const ex=new Float32Array(M);for(let i=N;i<M;i++){ex[i]=1;for(let s=1;s<5;s++)for(let k=0;k<2;k++)S[s][2*i+k]=S[s][2*(i%N)+k]}
const rnd=new Float32Array(M).map(R),cv=$('gl'),gl=cv.getContext('webgl',{alpha:false,antialias:false});
const box=$('lab');for(const l of labels){l.e=document.createElement(l.k>=0?'button':'span');l.e.textContent=l.t;box.append(l.e);if(l.k>=0){const go=()=>{hi=l.k;tell()};l.e.addEventListener('click',go);l.e.addEventListener('pointerenter',go)}}
const tell=()=>{const p=$('ag');p.textContent='';const b=document.createElement('b');b.textContent=hi<0?'What you’re seeing: ':'The '+AG[hi][0].toLowerCase()+' agent ';p.append(b,hi<0?'each circle is an agent, and the moving dots are messages. Tap one to see its job.':AG[hi][1]);labels.forEach(l=>{if(l.k>=0)l.e.setAttribute('aria-pressed',l.k===hi)})};tell();
let W=1,Ht=1,sx=1,cx=0,cy=0,narrow=false;const dpr=Math.min(devicePixelRatio||1,2);
const steps=[...document.querySelectorAll('.step')];
const rb=[...$('rail').children];let rc=-1;const rail=i=>{if(i===rc)return;rc=i;rb.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-current',j===i)})};rb.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:$('story').offsetTop+steps[0].offsetHeight*(i+.12)})));rb.forEach(b=>b.setAttribute('aria-label',b.textContent));
const where=()=>{const y=-$('story').getBoundingClientRect().top,h=steps[0].offsetHeight,f=y/h,k=Math.min(4,Math.max(0,Math.floor(f))),t=Math.min(1,Math.max(0,(f-k-.42)/.5));return k>=4?4:k+t*t*(3-2*t)};
const size=()=>{const r=$('stage').getBoundingClientRect();W=r.width;Ht=r.height;narrow=W<=900;cv.width=W*dpr;cv.height=Ht*dpr;sx=narrow?Math.min(W*.46,Ht*.25):Math.min(W*.265,Ht*.43);cx=narrow?W/2:W*.715;cy=narrow?Ht*.33:Ht*.51;for(const l of labels){l.e.style.left=cx+l.x*sx+'px';l.e.style.top=cy-l.y*sx+'px';if(l.k>=0){l.e.style.width=.36*sx+'px';l.e.style.height=.19*sx+42+'px'}if(l.s===3)l.e.style.fontSize=narrow?'10px':'13px'}};
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
gl.attachShader(P,sh(gl.VERTEX_SHADER,`attribute vec2 a0,a1,a2,a3,a4;attribute vec4 tr;attribute float r,g,ex;uniform float hh;uniform float s,t,px;uniform vec2 res,c,m;uniform float k;varying float al;
vec2 at(float i){if(i<.5)return a0;if(i<1.5){if(dot(tr,tr)>0.)return mix(tr.xy,tr.zw,fract(r*7.+t*(.10+r*.12)));return a1;}if(i<2.5)return a2;if(i<3.5)return a3;return a4;}
void main(){float f=floor(min(s,3.999)),u=s-f,d=r*.38,q=smoothstep(d,d+.62,u);vec2 A=at(f),B=at(f+1.),p=mix(A,B,q);float mid=q*(1.-q)*4.;float an=r*50.+t*.4;p+=mid*.32*vec2(cos(an),sin(an*1.3))*(.35+fract(r*13.));p+=mix(.0007,.0022,clamp(s*2.,0.,1.))*vec2(sin(t*.9+r*90.),cos(t*.8+r*70.));
float nr=smoothstep(.3,.02,abs(s-1.)),ot=(hh>-.5&&g>-.5&&abs(g-hh)>.5)?nr:0.;vec2 G=c+vec2(p.x,-p.y)*k;vec2 w=G-m;float l=length(w);G+=w/max(l,1.)*26.*exp(-l*l/3600.)*(1.-nr);gl_Position=vec4(G.x/res.x*2.-1.,1.-G.y/res.y*2.,0,1);gl_PointSize=px*(.85+.4*fract(r*31.));al=(1.-mid*.45)*(1.-.8*ot)*(1.-ex*smoothstep(.02,.6,s));}`));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying float al;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.),smoothstep(.5,.3,d)*al);}'));
gl.linkProgram(P);gl.useProgram(P);const at=(n,d,z)=>{const b=gl.createBuffer(),l=gl.getAttribLocation(P,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,0,0)};S.forEach((d,i)=>at('a'+i,d,2));at('tr',travel,4);at('r',rnd,1);at('g',gid,1);at('ex',ex,1);
const U=n=>gl.getUniformLocation(P,n),us=U('s'),ut=U('t'),up=U('px'),ur=U('res'),uc=U('c'),um=U('m'),uk=U('k'),uh=U('hh');gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,1);
let cur=0,mx=-999,my=-999,vis=true;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}});new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe($('stage'));
const draw=T=>{if(vis){const s=where();cur=still?Math.round(s):cur+(s-cur)*.16;if(Math.abs(s-cur)<.0005)cur=s;gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(us,cur);gl.uniform1f(ut,still?0:T/1000);const pw=Math.min(1,Math.max(0,cur*2));gl.uniform1f(up,(Math.max(1.5,sx/210)*pw+Math.max(1.15,sx/255)*(1-pw))*dpr);gl.uniform2f(ur,W,Ht);gl.uniform2f(uc,cx,cy);gl.uniform2f(um,mx,my);gl.uniform1f(uk,sx);gl.uniform1f(uh,hi);rail(Math.round(cur));gl.drawArrays(gl.POINTS,0,cur<.65?M:N);for(const l of labels)l.e.classList.toggle('on',Math.abs(cur-l.s)<.06)}requestAnimationFrame(draw)};size();requestAnimationFrame(draw)}
else{const c=cv.getContext('2d');const d=()=>{size();c.scale(dpr,dpr);c.fillStyle='#fff';for(let i=0;i<M;i++)c.fillRect(cx+S[0][2*i]*sx,cy-S[0][2*i+1]*sx,1.4,1.4)};d();addEventListener('resize',d)}
addEventListener('resize',size);
}
