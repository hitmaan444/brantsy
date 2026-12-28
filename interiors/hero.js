/* The picture at the top of the page: a flat floor plan stands up and becomes a furnished home, then turns slowly.
   Drawn by hand on a small canvas, so nothing heavy is loaded. It rests when it is off the screen or when the visitor asks for less motion. */
(()=>{const C=document.querySelector('#h3d');if(!C)return;const g=C.getContext('2d'),W=8.4,D=6.4,H=1.25,T=15;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const R=[[0,0,5,3.8,'#cfb48f'],[5,0,3.4,3.8,'#d8c3a0'],[0,3.8,3.4,2.6,'#cfb48f'],[3.4,3.8,2.2,2.6,'#a7c9d8'],[5.6,3.8,2.8,2.6,'#d9c7a6']];
/* walls: x,y,X,Y; gaps are doors */
const WL=[[0,0,1.2,0],[3.4,0,6,0],[7.6,0,W,0],[1.2,0,3.4,0,1],[6,0,7.6,0,1],[W,0,W,1.2],[W,1.2,W,2.8,1],[W,2.8,W,4.4],[W,4.4,W,5.8,1],[W,5.8,W,D],[W,D,3.9,D],[3,D,0,D],[0,D,0,5.6],[0,5.6,0,4.4,1],[0,4.4,0,0],[5,0,5,1.3],[5,2.5,5,3.8],[0,3.8,2.2,3.8],[3,3.8,3.9,3.8],[4.7,3.8,6.2,3.8],[7,3.8,W,3.8],[3.4,3.8,3.4,D],[5.6,3.8,5.6,D]];
/* things: x,y,w,d,z,h,colour,start */
const B=[[.7,.9,3,2,0,.02,'#f3ead8',0],[.9,.15,2.5,.9,0,.42,'#d98a4e',.1],[.9,.15,2.5,.25,.42,.4,'#c97a40',.1],[1.6,1.6,1.1,.6,.3,.08,'#8a5a34',.3],[1.3,3.35,1.8,.35,0,.45,'#8a5a34',.4],[1.6,3.5,1.2,.06,.5,.65,'#222',.5],[4.35,.25,.4,.4,0,.35,'#c4522b',.6],[4.3,.2,.5,.5,.35,.75,'#5e8a55',.65],
 [5.3,.12,2.9,.6,0,.9,'#f3f1ec',.2],[7.75,.8,.55,.6,0,1.2,'#dfe3e4',.35],[6.1,2.1,1.4,.85,.68,.08,'#a9743f',.45],[6.7,2.4,.2,.25,0,.68,'#8a5a34',.45],[5.85,2.3,.2,.45,0,.5,'#8fb0bf',.55],[7.55,2.3,.2,.45,0,.5,'#8fb0bf',.55],
 [.15,4.4,2,1.7,0,.4,'#dcd8ce',.3],[.15,4.4,.15,1.7,.4,.45,'#8a5a34',.3],[.4,4.55,.45,.65,.4,.12,'#fff',.5],[.4,5.3,.45,.65,.4,.12,'#fff',.5],[1.1,4.4,1.05,1.7,.4,.05,'#6d8071',.55],
 [3.55,5.4,.9,.9,0,.06,'#fff',.4],[4.85,4,.55,.45,0,.75,'#c9a271',.5],[4.95,5.5,.5,.4,0,.4,'#fff',.6],
 [5.8,5.3,2,.95,0,.4,'#a7b9b2',.35],[5.9,5.4,.4,.75,.4,.1,'#fff',.55],[7.6,3.95,.65,1.1,0,.7,'#c9a271',.5]];
const mix=(c,k)=>{const n=parseInt(c.length<5?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.round(v*k)).join()})`};
const ez=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},pop=t=>{t=Math.max(0,Math.min(1,t));return 1-(1-t)**3};
let turn=0,pull=0,w=0,h=0,k=1;
function size(){const q=Math.min(2,devicePixelRatio||1);w=C.clientWidth;h=C.clientHeight;C.width=w*q;C.height=h*q;g.setTransform(q,0,0,q,0,0)}
function draw(s){/* up: how far the camera has come down and the walls have grown */const end=ez((s-T+1.6)/1.5),up=ez((s-1.5)/1.8)*(1-end),line=ez(s/1.4),a=-.1*up+(up?.62*up+Math.sin((s-3)*.33)*.32*ez((s-3)/2)*(1-end):0)+pull,e=Math.PI/2-up*.78,sa=Math.sin(a),ca=Math.cos(a),se=Math.sin(e),ce=Math.cos(e);
 {const p=W+1.3,q=D+1.3,A=Math.abs(sa);k=Math.min(w/(p*ca+q*A),h/((p*A+q*ca)*se+(H+.35)*ce*up+.1))}
 const P=(x,y,z)=>{x-=W/2;y-=D/2;const X=x*ca-y*sa,Y=x*sa+y*ca;return[w/2+X*k,h/2+(Y*se-(z-.5*up)*ce)*k,Y*ce+z*se]};
 const face=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(c){g.fillStyle=c;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=1;g.stroke()}};
 g.clearRect(0,0,w,h);
 /* paper, then floors */const m=.55;g.globalAlpha=1;face([P(-m+.12,-m+.12,-.06),P(W+m+.12,-m+.12,-.06),P(W+m+.12,D+m+.12,-.06),P(-m+.12,D+m+.12,-.06)],'#8fd0ff');face([P(-m,-m,0),P(W+m,-m,0),P(W+m,D+m,0),P(-m,D+m,0)],'#f6ecd6','#111');
 g.globalAlpha=up;for(const r of R)face([P(r[0],r[1],0),P(r[0]+r[2],r[1],0),P(r[0]+r[2],r[1]+r[3],0),P(r[0],r[1]+r[3],0)],r[4]);g.globalAlpha=1;
 const F=[],box=(x,y,z,X,Y,Z,c,al=1,wall=0)=>{const t=[P(x,y,Z),P(X,y,Z),P(X,Y,Z),P(x,Y,Z)],o=[P(x,y,z),P(X,y,z),P(X,Y,z),P(x,Y,z)],far=P((x+X)/2,(y+Y)/2,(z+Z)/2)[2],L=[];/* only the sides that face us */if(Math.abs(ce)>.01&&Z-z>.001)[[0,1,-ca,.82],[1,2,sa,.7],[2,3,ca,.9],[3,0,-sa,.76]].forEach(q=>{if(q[2]>0)L.push([[o[q[0]],o[q[1]],t[q[1]],t[q[0]]],q[3]])});F.push([far,()=>{g.globalAlpha=al;L.forEach(q=>face(q[0],mix(c,q[1]),wall?mix(c,q[1]):'#0002'));face(t,mix(c,1),wall?mix(c,1):'#0003');g.globalAlpha=1}])};
 /* furniture drops in, one after another */
 for(const b of B){const p=pop((s-3-b[7]*3.2)/.7)*(1-ez((s-T+2.4)/.8));if(p<=0)continue;const dz=(1-p)*1.6;box(b[0],b[1],b[4]+dz,b[0]+b[2],b[1]+b[3],b[4]+b[5]+dz,b[6],Math.min(1,p*1.6))}
 /* walls: thick lines on paper first, then they rise; the near ones stay low */
 const n=WL.length;WL.forEach((q,i)=>{const l=Math.max(0,Math.min(1,line*n*.35-i*.25+.0)),L=Math.hypot(q[2]-q[0],q[3]-q[1]),st=Math.ceil(L/.7),v=q[0]===q[2],y1=line>=1?1:Math.min(1,l);if(y1<=0)return;const mx=(q[0]+q[2])/2,my=(q[1]+q[3])/2,edge=(v?(mx===0||mx===W):(my===0||my===D)),X=mx-W/2,Y=my-D/2,near=edge&&(v?X*sa>.3:Y*ca>.3),hh=H*up*(near?.18:edge?1:.62)*(q[4]?near?1:.42:1),th=.07;
  for(let j=0;j<st;j++){const a0=j/st*y1,a1=(j+1)/st*y1,x0=q[0]+(q[2]-q[0])*a0,x1=q[0]+(q[2]-q[0])*a1,z0=q[1]+(q[3]-q[1])*a0,z1=q[1]+(q[3]-q[1])*a1;box(Math.min(x0,x1)-(v?th:0),Math.min(z0,z1)-(v?0:th),0,Math.max(x0,x1)+(v?th:0),Math.max(z0,z1)+(v?0:th),Math.max(.002,hh),up<.06?q[4]?'#8fd0ff':'#222222':q[4]?'#e9e2d2':'#fffaf0',1,1)}});
 F.sort((p,q)=>p[0]-q[0]).forEach(f=>f[1]())}
let t0=0,at=1.2,on=false,id=0;const STILL=8;
function tick(n){id=0;if(!on)return;if(!w)size();const d=Math.min(400,n-t0);t0=n;at=(at+d/1000)%T;pull+=(turn-pull)*.08;draw(at);id=requestAnimationFrame(tick)}
function go(){cancelAnimationFrame(id);id=0;if(!C.clientWidth)return;if(quiet.matches){size();draw(STILL);return}if(on&&!document.hidden){t0=performance.now();id=requestAnimationFrame(tick)}}
new IntersectionObserver(e=>{on=e[0].isIntersecting;go()}).observe(C);document.addEventListener('visibilitychange',go);quiet.addEventListener('change',go);new ResizeObserver(()=>{size();if(!id&&w)draw(quiet.matches?STILL:at)}).observe(C);
C.addEventListener('pointermove',e=>{const r=C.getBoundingClientRect();turn=((e.clientX-r.left)/r.width-.5)*.9});C.addEventListener('pointerleave',()=>turn=0);
window.H3D={draw:s=>{size();draw(s)}}})();
