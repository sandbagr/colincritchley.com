// How a language model picks its next word: tokens, vectors, layers, then the path one word takes on an x, y, z graph
(function(){
const cv=document.getElementById('mv');if(!cv)return;const g=cv.getContext('2d'),H=470,D=Math.min(2,devicePixelRatio||1),FF='Geist,Arial,sans-serif',$=i=>document.getElementById(i);
let W=0,m=0,T=0,was=0,on=false,play=true,last='';
const still=document.documentElement.hasAttribute('data-reduce-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)},cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)},eo=v=>1-Math.pow(1-cl(v),4),mx=(a,b,u)=>a+(b-a)*u;
const TK=['The','capital','of','France','is'],L=5,N=8,V=[],S0=[[-.4,-.4,.6],[.5,0,-.6],[-.8,.1,-.4],[.3,.9,.8],[.4,-.9,.2]],Q=[.6,.5,.4],WAY=[S0[4],[-.1,-.7,.6],[-.5,-.2,.5],[-.4,.3,0],[.1,.6,-.1],Q];
for(let l=0;l<=L;l++)V.push(TK.map((w,k)=>[...Array(N)].map((_,j)=>l==0&&j<3?S0[k][j]:k==4&&j<3?WAY[l][j]:l?cl(V[l-1][k][j]*.72+(R(l*61+k*17+j*5+2)-.5)*1.15,-.99,.99):(R(k*19+j*7+4)-.5)*1.9)));
const ST=[2.4,4.1,5.5,7.1,8.4],PE=10.1;
const col=a=>'rgba(255,255,255,'+cl(a).toFixed(3)+')',sq=(x,y,s,a)=>{g.fillStyle=col(a);g.fillRect(x-s/2,y-s/2,s,s)};
function tx(w,x,y,z,a,al='center',b=500,ha=0){if(a<=.01)return;g.font=b+' '+z+'px '+FF;g.textAlign=al;g.textBaseline='middle';if(ha){g.lineWidth=4;g.strokeStyle='rgba(0,0,0,'+cl(a)+')';g.lineJoin='round';g.strokeText(w,x,y)}g.fillStyle=col(a);g.fillText(w,x,y)}
function ln(a,b,al,w=1,ds){if(al<=.01)return;g.strokeStyle=col(al);g.lineWidth=w;g.setLineDash(ds||[]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.setLineDash([])}
const dot=(x,y,r,a)=>{g.fillStyle=col(a);g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function box(w,x,y,z,a){if(a<=0)return;g.font='700 '+z+'px '+FF;const q=g.measureText(w).width+z*.9;g.fillStyle=col(a);g.fillRect(x-q/2,y-z*.75,q,z*1.5);g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(0,0,0,'+a+')';g.fillText(w,x,y+1)}
const num=v=>(v<=-.05?'−':'')+Math.abs(v).toFixed(1),co=p=>'('+p.map(num).join(', ')+')',set=(T,l,j)=>cl((T-ST[l]-.5-j*.07)/.22);
function panes(T){const x0=m?66:104,x1=W-(m?30:60),ox=m?19:34,oy=m?14:20,lh=m?42:44,cy=292,sp=(x1-x0-ox)/(L-1),pt=(x,y,z)=>[x+z*ox,cy+(y-2)*lh-z*oy],pp=l=>x0+ox*.8+l*sp;let at=-1;ST.forEach((s,l)=>{if(T>=s)at=l});
const word=TK.map((w,k)=>{let p=-.85;ST.forEach((s,l)=>{p=mx(p,l,eo((T-s-R(l*7+k*3+1)*.22)/.38))});return p}),vec=k=>{for(let j=0;j<N;j++){let v=V[0][k][j];for(let l=0;l<L;l++)v=mx(v,V[l+1][k][j],set(T,l,j));const q=pt(pp(0)+word[k]*sp,k,(j-3.5)*.25);sq(q[0],q[1],m?5.2:7.6,(.12+.88*Math.abs(v))*(k<4?.5:1))}},dr=[];
TK.forEach((w,k)=>tx(w,0,cy+(k-2)*lh,m?14:18,T<ST[0]?.3:k<4?.55:1,'left',k<4?500:700));
for(let l=L-1;l>=0;l--){TK.forEach((w,k)=>{if(!dr[k]&&word[k]>l+.001){vec(k);dr[k]=1}});const X=pp(l),d=T-ST[l],hit=cl(d/.3)*cl((1.35-d)/.35);g.beginPath();[[-.6,-1.15],[-.6,1.15],[4.6,1.15],[4.6,-1.15]].forEach((c,i)=>{const q=pt(X,c[0],c[1]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fillStyle='rgba(0,0,0,.12)';g.fill();g.fillStyle=col(.03+.06*hit);g.fill();g.strokeStyle=col(.42+.58*hit);g.lineWidth=1;g.stroke();
for(let i=0;i<16;i++)for(let j=0;j<7;j++){const q=pt(X,-.4+i*.32,(j-3)*.31);sq(q[0],q[1],m?2.1:2.8,.1+.32*R(i*7+j+l*120)+hit*.6*(Math.abs(i/16-((d*1.1)%1))<.12?1:.15))}
const lk=cl((d-.3)/.15)*cl((.95-d)/.25);if(lk>0)for(let k=0;k<4;k++){const A=pt(X,k,0),B=pt(X,4,0);g.strokeStyle=col(lk*.9);g.lineWidth=1.4;g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(A[0]+(4-k)*(m?7:11),(A[1]+B[1])/2,B[0],B[1]);g.stroke()}}TK.forEach((w,k)=>{if(!dr[k])vec(k)});
tx('The layers of one transformer',(pp(0)+pp(L-1))/2,H-9,m?13:15,.75);const ch=m?17:19,ty=26,cw=Math.min(sp-(m?15:22),46);for(let l=-1;l<L;l++){const x=l<0?Math.max(cw/2+5,m?22:30):pp(l),A=l<0?1:cl((T-ST[l]-.25)/.2);if(A<=0)continue;const on=l==at,f=A*(on?1:.55);if(l<0||l==L-1)tx(l<0?'Start':'Finish',x,10,12,f);for(let j=0;j<6;j++){let v=V[l+1][4][j];if(l>=0&&set(T,l,j)<1)v=T-ST[l]>.35?R(j+l*9+Math.floor(T*22))*1.8-.9:V[l][4][j];const y=ty+j*ch,b=Math.abs(v)*f;g.fillStyle=col(f*.1+.82*b);g.fillRect(x-cw/2,y,cw,ch-2);g.font='500 12px '+FF;g.textAlign='center';g.textBaseline='middle';g.fillStyle=b>.4?'rgba(0,0,0,'+A+')':col(A*(on?1:.85));g.fillText(num(v),x,y+ch/2-.5)}
g.strokeStyle=col(f);g.lineWidth=1.5;[-1,1].forEach(s=>{const e=x+s*(cw/2+1),yb=ty+6*ch;g.beginPath();g.moveTo(e,ty-3);g.quadraticCurveTo(e+s*7,(ty+yb)/2,e,yb+1);g.stroke()});if(l>=0)ln([x,ty+6*ch+4],pt(pp(l),-.6,0),f*.8)}}
const PTS=[['Paris',.7,.6,.5],['Lyon',.4,.8,.2],['Rome',.9,.3,.1],['France',.3,.5,.8],['dog',-.7,-.4,.5],['cat',-.5,-.7,.7],['river',-.7,.6,-.4],['lake',-.9,.3,-.6],['guitar',.5,-.6,-.5],['song',.3,-.9,-.3]],LK=[[4,5],[6,7],[8,9],[0,3],[0,1],[0,2],[1,3]];
function cam(t){const y=-.6+.26*Math.sin(t*.4),p=.36,s=m?W*.285:142,a=Math.cos(y),b=Math.sin(y),c=Math.cos(p),d=Math.sin(p);return v=>{const X=v[0]*a+v[2]*b,Z=-v[0]*b+v[2]*a,Y=v[1]*c-Z*d,z=v[1]*d+Z*c,f=4.6/(4.6-z);return[W/2+X*s*f,H/2+18-Y*s*f,f]}}
function axes(P,a){for(let i=-4;i<=4;i++){ln(P([i/4,-1,-1]),P([i/4,-1,1]),a*.2);ln(P([-1,-1,i/4]),P([1,-1,i/4]),a*.2)}const o=[-1,-1,-1];[[[1.15,-1,-1],'x'],[[-1,1.15,-1],'y'],[[-1,-1,1.15],'z']].forEach(e=>{const A=P(o),B=P(e[0]);ln(A,B,a*.85,1.5);const u=Math.hypot(B[0]-A[0],B[1]-A[1]);tx(e[1],B[0]+(B[0]-A[0])/u*12,B[1]+(B[1]-A[1])/u*12,16,a,'center',600)})}
const drop=(P,v,a)=>{const A=P(v),B=P([v[0],-1,v[2]]);ln(A,B,a*.55,1,[3,4]);dot(B[0],B[1],2,a*.5)};
function start(t){const P=cam(t+1),a=ez(t/.6);axes(P,a);TK.forEach((w,k)=>{const u=eo((t-.7-k*.45)/.7);if(u<=0)return;const v=S0[k],e=P(v),x=mx(W/2+(k-2)*Math.min(66,W*.18),e[0],u),y=mx(20,e[1],u);if(u>.9)drop(P,v,cl((u-.9)*10));dot(x,y,5,1);const l=k==0||k==2||x>W-115?'right':'left',s=l=='left'?10:-10;tx(w,x+s,y-8,m?15:17,1,l,600,1);tx(co(v),x+s,y+9,m?12:13,.8*u,l,500,1)});return t<3?'Each token becomes a point in space. Its vector is its address: (x, y, z).':'Real vectors have thousands of numbers. This shows the first three.'}
const at3=p=>{const i=Math.min(L-1,Math.floor(p)),u=p-i;return[0,1,2].map(j=>mx(WAY[i][j],WAY[i+1][j],u))};
const lab=(P,p,k,f,c)=>{const e=P(p.slice(1)),l=k==1||(k>2&&k<8)||k==10||k==11||e[0]>W-64?'right':'left',s=l=='left'?9:-9;dot(e[0],e[1],c?4:3,f);tx(p[0],e[0]+s,e[1]-(k==1?8:0),m?13:15,f*(c?.95:.75),l,500,1)};
const ring=(q,t)=>{dot(q[0],q[1],6,1);g.strokeStyle=col(.8*(1-(t*.7)%1));g.lineWidth=1.2;g.beginPath();g.arc(q[0],q[1],6+14*((t*.7)%1),0,7);g.stroke()};
const paris=(P,w)=>{if(w<=0)return;const e=P(PTS[0].slice(1)),x=Math.min(W-40,e[0]+(m?30:40)),y=e[1]-24;box('Paris',x,y,mx(12,m?19:24,w),w);tx(co([.7,.6,.5]),x,y+(m?23:27),12,w,'center',500,1)};
function trip(t){const P=cam(t),a=ez(t/.6);axes(P,a);let p=0;for(let i=0;i<L;i++)p+=ez((t-1-i*.95)/.5);const q3=at3(p),q=P(q3),end=ez((t-6)/.6),win=ez((t-7)/.6),near=ez((t-4.2)/1);
for(let i=0;i<110;i++){const v=[1,2,3].map(j=>R(i*5+j)*2-1),z=P(v);dot(z[0],z[1],1.1*z[2],a*.3)}
TK.forEach((w,k)=>{if(k==4)return;const e=P(S0[k]),l=k!=3?'right':'left',s=l=='left'?9:-9,f=a*.5*(1-near);dot(e[0],e[1],3.5,f);tx(w,e[0]+s,e[1],m?13:15,f,l,500,1)});
PTS.forEach((c,k)=>{if(k!=0||win<.02)lab(P,c,k,near*(k<4?1:.6*(1-.4*win)),k<4)});
if(end>0)[1,2,3].forEach(k=>{const e=P(PTS[k].slice(1));ln(q,[mx(q[0],e[0],end),mx(q[1],e[1],end)],.6*(1-.4*win),1.4)});if(end>0){const e=P(PTS[0].slice(1));ln(q,[mx(q[0],e[0],end),mx(q[1],e[1],end)],1,2+3*win)}
g.lineWidth=2.4;let o=P(WAY[0]);for(let u=.04;u<=p+.001;u+=.04){const n=P(at3(Math.min(u,L)));ln(o,n,.35+.65*u/L,2.2);o=n}ln(o,q,1,2.2);WAY.forEach((w,i)=>{if(p>i-.02){const e=P(w);dot(e[0],e[1],i?3.6:5,.9);if(i==0)tx('start',e[0]+10,e[1]+4,13,.8,'left',500,1)}});
drop(P,q3,.8);ring(q,t);tx('“is” = '+co(q3),W/2,12,m?16:18,a,'center',600,1);paris(P,win);
return t<1?'Back to the same graph. “is” starts at its first address.':t<5.8?'Each layer moved it. Its path is the model working out what comes next.':t<7?'It ends up near words it now relates to.':'The closest one becomes the next word: Paris.'}
const PL=[[start,0,5.2],['p',1.2,PE],[trip,0,11]];
function draw(t){const p=PL,tot=p.reduce((s,x)=>s+x[2]-x[1],0);t%=tot;for(const s of p){const d=s[2]-s[1];if(t<d){g.globalAlpha=Math.min(ez(t/.35),ez((d-t)/.35));const T=s[1]+t;let c;if(s[0]=='p'){panes(T);c=T<ST[1]?'The words go through the layers of the model. At each one they share context, and their numbers change.':T<ST[4]?'Watch the numbers for “is” at the top. Every layer changes its address.':'After the last layer, the vector is finished.'}else c=s[0](T);g.globalAlpha=1;return c}t-=d}return last}
const btn=$('mp'),cap=$('ml'),lab2=()=>{btn.textContent=play?'Pause':'Play'};
function size(){const w=cv.clientWidth;if(w&&w!==W){W=w;m=W<500;cv.width=W*D;cv.height=H*D}return W>0}
function one(){if(!size())return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const c=draw(T);if(c!==last)cap.textContent=last=c}
function fr(n){if(!on||!play)return;T+=Math.min(.1,(n-was)/1000);was=n;one();requestAnimationFrame(fr)}
const go=()=>{was=performance.now();requestAnimationFrame(fr)};
if(still){play=false;T=5.2+(PE-1.2)+8.5}
btn.addEventListener('click',()=>{play=!play;lab2();if(play&&on)go()});$('mr').addEventListener('click',()=>{T=0;last='';if(!play){play=true;lab2()}if(on)go();else one()});
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;if(play)go();else one()}else if(!v)on=false},{threshold:.15}).observe(cv);
new ResizeObserver(()=>{if(!on||!play)one()}).observe(cv);document.fonts.ready.then(one);lab2()})();
