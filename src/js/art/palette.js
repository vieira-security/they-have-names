/* ---------- PALETA ÚNICA: mexa aqui para mudar as cores do jogo todo ---------- */
const PAL=['#371a12','#5c3823','#7a4521','#a9682e','#d49447','#f3bd68','#ffe3a1','#fff4cf','#ffffff','#443b36','#6f655c','#a2978a','#d3c8b6','#a83c2a','#eeb43a','#a8b45c','#75803f','#4d5a30'];
const DUO=[['#4b3b2f','#a99a82','#f1e8d4'],['#38382a','#86866a','#e4dfc6'],['#2f2c2a','#7a736c','#cfc6b8'],['#1d1823','#504659','#c4b8bd'],['#342220','#836055','#dfc5ae'],['#352a20','#93805f','#ebdcba'],['#110d0d','#483733','#ae9888'],['#0b0a14','#363148','#9d95b2'],['#3a2b22','#85735e','#cfc1a4']];
const rgb=c=>{if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))};
const PR=PAL.map(rgb),qm=new Map;
const poucas=c=>{let v=qm.get(c);if(!v){const a=rgb(c);let m=1e9;PR.forEach((b,i)=>{const d=3*(a[0]-b[0])**2+4*(a[1]-b[1])**2+2*(a[2]-b[2])**2;if(d<m){m=d;v=PAL[i]}});qm.set(c,v)}return v};
const duo=i=>{const m=new Map,D=DUO[i];return c=>{let v=m.get(c);if(!v){const a=rgb(c),t=Math.round((a[0]*.3+a[1]*.59+a[2]*.11)/255*10)/10;v=t<.5?mix(D[0],D[1],t*2):mix(D[1],D[2],t*2-1);m.set(c,v)}return v}};
let MODO=poucas;const com=(m,fn)=>{const a=MODO;MODO=m;const x=fn();MODO=a;return x};
function px(w,h,fn,lin=1){
  const g=new Array(w*h).fill(0),d=(x,y,c)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=c};
  const A={w,h,d,g,
  r:(x,y,a,b,c)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)d(x+i,y+j,c)},
  e:(cx,cy,rx,ry,c)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1)d(x,y,c)},
  s:(cx,cy,rx,ry,c,b=0)=>{const n=c.length;for(let y=Math.floor(cy-ry-3);y<=cy+ry+3;y++)for(let x=Math.floor(cx-rx-3);x<=cx+rx+3;x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,a=Math.atan2(v,u),q=b?1+b*Math.cos(2*a+.9)+b*.7*Math.sin(3*a+.4):1,k=(u*u+v*v)/(q*q);if(k<=1){const z=Math.sqrt(1-k),l=1-(-u*.45-v*.62+z*.66);d(x,y,c[Math.max(0,Math.min(n-1,Math.floor(l*n*.68+(by(x,y)-.5)*.8)))])}}},
  l:(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2||1;for(let i=0;i<=n;i++)A.r(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t,c)},
  p:(P,c)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=0;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if(b>y+.5!==f>y+.5&&x+.5<(e-a)*(y+.5-b)/(f-b)+a)k=!k}if(k)d(x,y,c)}},
  sky:(C,H)=>{const n=(C.length-1)*3;for(let y=0;y<H;y++){const q=Math.min(n,Math.floor(y/H*(n+1)))/3,i=Math.min(C.length-2,Math.floor(q));A.r(0,y,w,1,mix(C[i],C[i+1],q-i))}},
  hill:(b,a,f,q,c,hi)=>{for(let x=0;x<w;x++){const y=Math.round(b-a*(.5+.5*Math.sin(x*f+q))-a*.3*Math.sin(x*f*2.3+q));A.r(x,y,1,h-y,c);A.r(x,y,1,2,hi)}}};
  fn(A);
  if(lin){const o=g.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!o[y*w+x]&&((x&&o[y*w+x-1])||(x<w-1&&o[y*w+x+1])||(y&&o[y*w+x-w])||(y<h-1&&o[y*w+x+w])))g[y*w+x]=K}
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');for(let i=0;i<g.length;i++)if(g[i]){x.fillStyle=MODO?MODO(g[i]):g[i];x.fillRect(i%w,i/w|0,1,1)}return c}
/* batata-doce: comprida, pontas finas e levemente curva */
const DC=['#e3b3ab','#c07f82','#965767','#6a394b'],docura=c=>DC.includes(c)?c:poucas(c),crua=t=>{const V=[...TIPOS[t].c,TIPOS[t].h,'#ffffff'];return c=>V.includes(c)?c:poucas(c)};
function corpoBola(A,cx,cy,k,C){for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const u=(x+.5-cx)/(25.5*k),v=(y+.5-cy)/(23.5*k),q=u*u+v*v;if(q>1)continue;const l=-u*.5-v*.7+Math.sqrt(1-q)*.5;A.d(x,y,l>.74?C[0]:l>.28?C[1]:l>-.18?C[2]:C[3])}}
const forma=t=>t===1?corpoDoce:t===3?corpoBola:corpo;
function corpoDoce(A,cx,cy,k,C){for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const u=(x+.5-cx)/(35*k),q=Math.abs(u);if(q>=1)continue;
  const v=(y+.5-cy-(3.5*u*u-2*u)*k)/((22.5+1.2*Math.sin(u*9))*k*(1-q**(u<0?2.1:2.9))**.72);if(Math.abs(v)>1)continue;
  const l=-u*.42-v*.72+Math.sqrt(Math.max(0,1-Math.min(1,u*u*.7+v*v)))*.5;A.d(x,y,l>.76?C[0]:l>.3?C[1]:l>-.2?C[2]:C[3])}}
function corpo(A,cx,cy,k,C){const f=(x,y)=>{const a=Math.hypot((x-cx+7.5*k)/1.12,y-cy-1.2*k)-20.5*k,b=Math.hypot((x-cx-12*k)/1.05,y-cy+3*k)-17.3*k,m=9*k,h=Math.max(m-Math.abs(a-b),0)/m;return Math.min(a,b)-h*h*m/4};
  for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const X=x+.5,Y=y+.5,D=f(X,Y);if(D>0)continue;const nx=(X-cx)/(31*k),ny=(Y-cy)/(24*k),z=Math.sqrt(Math.max(0,1-Math.min(1,nx*nx+ny*ny))),l=-nx*.5-ny*.72+z*.5;A.d(x,y,l>.74?C[0]:l>.3?C[1]:l>-.16?C[2]:C[3])}}
const olhinhos=(A,x,y,s=5)=>{for(const q of[x,x+s]){A.r(q,y,3,4,'#fff');A.r(q+1,y+1,2,2,K)}};
const mao=(A,c)=>{A.r(6,1,4,12,c[1]);A.r(6,1,1,12,c[0]);A.r(9,2,1,9,c[2]);A.r(7,1,2,2,c[0]);A.r(6,10,14,8,c[1]);for(const x of[10,13,16]){A.r(x,8,3,6,c[1]);A.r(x,8,3,1,c[0]);A.r(x+2,9,1,5,c[2])}A.r(18,10,2,8,c[2]);A.r(6,17,14,1,c[2]);A.r(5,12,8,3,c[0]);A.r(5,14,8,1,c[2]);A.r(4,12,2,5,c[1])};
const sp=a=>a.map(f=>px(24,24,f)),img=c=>`<img class="px${c.width===48?' n':''}" alt="" draggable="false" src="${(c.width===48?reduz(c,144):c).toDataURL()}">`;
