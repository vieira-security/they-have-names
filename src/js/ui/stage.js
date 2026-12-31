/* ---------- PALCO: um canvas só, 60 quadros por segundo ---------- */
const cv=$('cv'),X=cv.getContext('2d');let L2=2,W=0,H=0,DP=1,P=2,cy=0,fundo=null,chao=0,sq0=0,sv=0,PT=[],TX=[],CH=[],olX=0,olY=0,mostra=-1;
function pinta(era,w,h,chao){return com(duo(era),()=>px(w,h,A=>{const c=FUN[era](A,chao);for(let y=chao;y<h;y++)for(let x=0;x<w;x++){const t=(y-chao)/(h-chao);A.d(x,y,t<.1?c[0]:t<.45?mix(c[0],c[1],.5):c[1])}A.r(0,chao,w,1,c[2]);for(let i=0;i<w*h/520;i++){const y=chao+3+ha(i)*(h-chao-3);A.r(ha(i+70)*w,y,2+(y-chao)/9,1,i%2?c[2]:c[1])}},0));}
/* o cenário de cada era é riscado ponto a ponto, e demora: fica guardado enquanto o tamanho da tela não muda */
const FD=new Map;let FDt='';function fundoDe(e,w,h,c){const t=w+'x'+h+'x'+c;if(t!==FDt){FD.clear();FDt=t}let f=FD.get(e);if(!f)FD.set(e,f=pinta(e,w,h,c));return f}
let LX=.5;function cena(){eraV=S.era;yBan=0;if(!W)return;const bx=H<310&&W>420;LX=bx?.73:.5;cls($('stage'),'bx0',bx);P=Math.max(1,Math.round(Math.max(2,Math.min(W*.74/66,(H-(bx?8:60))/(bx?84:92)))*DP-.35))/DP;const w=Math.ceil(W/P),h=Math.ceil(H/P);cy=Math.round(bx?h-33:Math.max(h*.56,Math.min(h-30,122/P+48)));$('pot').style.left=LX*100+'%';chao=cy+8;
  fundo=fundoDe(eraV,w,h,chao);
  const b=$('pot');b.style.width=64*P+'px';b.style.height=54*P+'px';b.style.top=cy*P+'px'}
const gi=new Map,giro=(c,a,n=8)=>{const q=((Math.round(a/6.2832*n)%n)+n)%n;if(!q)return c;let m=gi.get(c);if(!m)gi.set(c,m={});return m[q+'/'+n]??=(()=>{const z=Math.max(c.width,c.height),o=document.createElement('canvas');o.width=o.height=z;const x=o.getContext('2d');x.imageSmoothingEnabled=false;x.translate(z/2,z/2);x.rotate(q/n*6.2832);x.drawImage(c,-c.width/2,-c.height/2);return o})()};
const sn=v=>Math.round(v*DP)/DP;
const spr=(c,x,y,s=P,sx=1,sy=1,r=0)=>{X.save();X.translate(sn(x),sn(y));if(r)X.rotate(r);X.scale(s*sx,s*sy);X.drawImage(c,-c.width/2,-c.height/2);X.restore()};
/* luz atrás da batata: raios em degraus de pixel, oito quadros pré-desenhados que giram devagar */
const LZ=[];for(let q=0;q<8;q++){const c=document.createElement('canvas'),R0=74;c.width=c.height=R0*2;const x=c.getContext('2d');x.fillStyle='#fff3dc';for(let i=0;i<R0*2;i++)for(let j=0;j<R0*2;j++){const u=i-R0+.5,v=j-R0+.5,r=Math.hypot(u,v);if(r>R0)continue;const a=(Math.atan2(v,u)/6.28319*10+q/8+20)%1,raio=Math.abs(a-.5)<.26;x.globalAlpha=r<44?.26:r<54?raio?.2:.12:r<64?raio?.13:.05:raio?.07:0;if(x.globalAlpha)x.fillRect(i,j,1,1)}LZ.push(c)}
let sobre=0,sob=0;$('pot').addEventListener('pointerenter',e=>{sobre=e.pointerType==='mouse'?1:0});$('pot').addEventListener('pointerleave',()=>sobre=0);
function palco(t,d){
  if(!fundo)return;X.setTransform(DP,0,0,DP,0,0);X.imageSmoothingEnabled=false;X.drawImage(fundo,0,0,fundo.width*P,fundo.height*P);
  const e=eraV;
  if([0,1,2,5].includes(e))for(let i=0;i<3;i++){const L=W+44*P;X.globalAlpha=.45,spr(NV,((ha(i)*L+t*(5+i*3))%L)-22*P,(chao*(.3+i*.17))*P,P),X.globalAlpha=1}
  if([3,6,7].includes(e))for(let i=0;i<14;i++){if(Math.sin(t*2+i*2.4)>.3){X.fillStyle='#fff';const x=ha(i+31)*W,y=ha(i+77)*chao*P*.8;X.fillRect(x-P,y,P*3,P);X.fillRect(x,y-P,P,P*3)}}
  if(e===7)for(const[a,b,z]of[[.12,.62,1],[.88,.4,1]])spr(giro(SG[9],calm?0:t*.4*z,32),W*a,chao*P*b,P/2);
  /* chuva de batatas */
  if(!calm){const n=eco>1?0:Math.min(W>500||H>600?26:12,3+Math.round(Math.log10(1+pps())*2));while(CH.length<n)CH.push({x:R()*W,y:-R()*H,v:45+R()*45,r:R()*6,w:R()*3-1.5});
    for(let i=CH.length;i--;){const o=CH[i];o.y+=o.v*d;o.r+=o.w*d;if(o.y>chao*P){if(CH.length>n){CH.splice(i,1);continue}o.y=-20;o.x=R()*W}X.globalAlpha=Math.min(.6,(chao*P-o.y)/80);spr(giro(PQT[S.tp],o.r,8),o.x,o.y);X.globalAlpha=1}}
  carnavalFundo(t,d);
  /* plateia */
  const q=Math.min(W>520?9:6,Math.round(Math.log2(1+S.g.reduce((a,b)=>a+b)))),Y0=(cy+34)*P,Y1=H-9*P;
  if(Y1>=Y0-6*P)for(let l=0;l<2;l++)for(let i=l;i<q;i+=2){const k=Math.ceil((q-l)/2),y=Math.min(Y1,l?Math.max(Y0,Y1):Math.max(Y0-4*P,Y1-15*P)),x=W*((i>>1)+(l?.5:.28)+.1*ha(i))/Math.max(1,k),h=calm?0:Math.max(0,Math.sin(t*(2+ha(i))+i*1.7))*4*P*(e>=3?1:0);X.fillStyle='#0003';X.fillRect(sn(x-6*P),sn(y+6*P),12*P,2*P);if(S.gre&&i%2===0)spr(ARTE.pgre,x+7*P,y-h-10*P,P/2);spr(MIT[S.tp],x,y-h);chapeu(x,y-h,i)}
  const cx=W*LX,py=cy*P;X.globalAlpha=[.75,.75,.8,.5,.75,.75,.3,.4][e];spr(LZ[calm?0:Math.floor(t*2)%8],cx,py-8*P);X.globalAlpha=1;
  sob+=(sobre-sob)*Math.min(1,d*14);
  if(ouro>0||febre>0){X.save();X.translate(cx,py);X.rotate(calm?0:t*(febre>0?.9:.25));X.fillStyle=febre>0?'#ff7a3a55':'#ffe05a40';for(let i=0;i<10;i++){X.rotate(.6283);X.beginPath();X.moveTo(0,0);X.lineTo(-9*P,-80*P);X.lineTo(9*P,-80*P);X.fill()}X.restore()}
  /* batata com mola */
  const F=Math.min(.033,d);sv+=(-430*sq0-15*sv)*F;sq0+=sv*F;const s=Math.abs(sq0)<.004?0:sq0,pis=e>=3&&(t%3.7)<.13,m=S.hap<35?0:S.hap<60?1:2,c=grande(e,m,pis?1:0);
  X.globalAlpha=.3;spr(SOM,cx,py+23*P,P,1+s);X.globalAlpha=1;if(!calm&&Math.abs(sq0)<.002&&t%4<.03)sv=1.1;
  X.save();/* a partir da Era 4 ela treme sozinha; com raiva, treme mais */const tre=!calm&&susto>0?(Math.sin(t*60)>0?P:-P):!calm&&e>=3&&(t%(S.gre||S.hap<35?1.4:6)<.55)?(Math.sin(t*55)>0?P:-P):0;X.translate(sn(cx+tre),sn(py+23*P));X.scale(P*(1+s)*(1+perto*.2+sob*.05),P*(1-s)*(1+perto*.2+sob*.05));X.drawImage(c,-40,-71);
  X.restore();
  if(quente>0){X.globalAlpha=.55;for(let i=0;i<7;i++){const u=(t*.9+i*.31)%1,z=P*(1.1+u);spr(FU,cx+(i-3)*9*P+Math.sin(t*3+i)*3*P,py-(20+u*26)*P,z)}X.globalAlpha=1}
  const esf=quente<=0&&frio>0&&performance.now()-ultT<1600;
  if((combo>.04||quente>0||esf)&&!emCena){const w=52*P,v=quente>0?quente/QD():esf?1-frio/FRIO():combo,x=sn(cx-w/2),y=sn(py+29*P);X.fillStyle=K;X.fillRect(x-P,y-P,w+2*P,5*P);X.fillStyle='#6b4a34';X.fillRect(x,y,w,3*P);X.fillStyle=quente>0&&t%.3<.15?'#fff4cf':esf?'#a2978a':'#f0b93f';X.fillRect(x,y,sn(w*v),3*P)}
  for(let i=PT.length;i--;){const o=PT[i];o.t+=d;if(o.t>o.f){PT.splice(i,1);continue}o.vy+=620*d;o.x+=o.vx*d;o.y+=o.vy*d;if(o.c){X.fillStyle=o.c;const z=P*(o.t<o.f*.6?2:1);X.fillRect(o.x,o.y,z,z)}else{o.r+=o.w*d;spr(giro(PQT[S.tp],o.r,4),o.x,o.y)}}
  carnavalFrente(t,d);
  X.textAlign='center';for(let i=TX.length;i--;){const o=TX[i];o.t+=d;if(o.t>1.3){TX.splice(i,1);continue}const k=Math.min(1,o.t*9),y=o.y-26-(o.g?80:105)*(1-(1-Math.min(1,o.t))**2);X.font=`400 ${Math.round((o.g?54:29)*(.6+.4*k))}px "Jersey 20",sans-serif`;X.globalAlpha=Math.max(0,Math.min(1,(1.3-o.t)*3));X.lineWidth=5;X.strokeStyle=K;X.strokeText(o.s,o.x,y);X.fillStyle=o.g||ouro>0||febre>0?'#ffd84a':'#fff';X.fillText(o.s,o.x,y);X.globalAlpha=1}
}
function estouro(x,y,n,g){sv+=g?7:3.4;TX.push({x:x+(R()-.5)*(g?10:34),y,s:n?'+'+f(n)+(g?'!':''):'nada',t:0,g});if(TX.length>22)TX.shift();if(calm)return;
  for(let i=0;i<3&&PT.length<70;i++)PT.push({x,y,vx:(R()-.5)*300,vy:-150-R()*190,t:0,f:.9,r:R()*6,w:R()*12-6});
  for(let i=0;i<6&&PT.length<90;i++)PT.push({x,y,vx:(R()-.5)*380,vy:-60-R()*260,t:0,f:.45+R()*.25,c:pick(['#fff3a0','#ffd23e','#fff','#a9682e'])})}
