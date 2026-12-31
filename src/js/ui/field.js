/* ---------- LAVOURA: cada lote se mexe do seu jeito ---------- */
/* quanto falta de cada desenho até o chão, em pontos de 48 */
const PE0=SG.map(c=>{const d=c.getContext('2d').getImageData(0,0,48,48).data;let y=47;for(;y;y--){let v=0;for(let i=0;i<48;i++)v|=d[(y*48+i)*4+3];if(v)break}return 47-y});
/* tamanho de cada um na plantação */
const TG=[18,18,23,26,22,26,26,26,24,24,24,23,23,23];
/* cada lote mostra até 150: quanto mais gente, mais fileiras e menor cada um. [até quantos, fileiras, tamanho máximo, distância entre fileiras] */
const LOTA=150,FILAS=[[20,2,99,13],[36,2,21,13],[75,4,16.5,9.5],[LOTA,5,13.5,8]];
const nasc=GEN.map(()=>[]),cont=GEN.map(()=>-1),lugar=GEN.map(()=>[]);/* cada lote tem seu ritmo: quanto mais gente, menos vezes por segundo. E eles se revezam: por quadro, só os mais atrasados, até uns 170 desenhos */
const feito=GEN.map(()=>-9);
function lavoura(t){const pn=$('vit'),a=pn.scrollTop,b=a+pn.clientHeight,vez=[];if(!pn.clientHeight)return;
  for(const el of pn.querySelectorAll('.lt')){const o=el.offsetTop;if(o+112<a||o>b)continue;const i=+el.dataset.l,n=S.g[i],p=(n<=20?1/32:n<=75?1/22:1/16)*LEVE[eco],at=(t-feito[i])/p;if(at>=1||at<0||!el.firstChild.width)vez.push([at<0?99:at,el])}
  vez.sort((x,y)=>y[0]-x[0]);let peso=0;
  for(const[,el]of vez){const i=+el.dataset.l;if(peso&&peso+Math.min(LOTA,S.g[i])>170)break;const anda=Math.min(1,Math.max(0,Math.min(.25,t-feito[i]))*7);feito[i]=t;const c=el.firstChild,w=el.clientWidth;if(c.width!==Math.round(w*DP)){c.width=Math.round(w*DP);c.height=Math.round(112*DP)}
    const n=Math.min(LOTA,S.g[i]),[,R0,mx,dy]=FILAS.find(q=>n<=q[0]);if(cont[i]<0)cont[i]=n;for(let k=cont[i];k<n;k++)nasc[i][k]=t+(k-cont[i])*Math.min(.04,1/(n-cont[i]));cont[i]=n;
    const x=c.getContext('2d');x.setTransform(DP*L2,0,0,DP*L2,0,Math.round((112-56*L2)*DP));x.imageSmoothingEnabled=false;const g=w/L2;for(let q=0;q<g;q+=96)x.drawImage(LO[i],q,0);
    const cl=Math.ceil(n/R0),pz=R0===2?9:0,ps=Math.min(25,(g-34)/Math.max(1,cl-1+(R0>2?.5:0)));lugar[i].length=n;peso+=n;
    for(let l=0;l<R0;l++)for(let k=l;k<n;k+=R0){const j=(k-l)/R0,ph=k*1.9,fy=31-(R0-1-l)*dy,m=calm||S.gre?0:t,chao=i<7||i>9;const ax=5+j*ps+(pz?l*Math.min(pz,ps*.5+1):l%2*ps/2),lg=lugar[i][k]||(lugar[i][k]=[ax,fy]);if(calm){lg[0]=ax;lg[1]=fy}else{lg[0]+=(ax-lg[0])*anda;lg[1]+=(fy-lg[1])*anda}
      let ux=lg[0],uy=lg[1],r=0,sx=1,sy=1;
      let px0=24,py0=48-PE0[i],bate=0;const cic=v=>(m*v+ha(k))%1,vai=u=>u*u*(3-2*u);
      if(!m);
      else if(i===0){const u=(m*.55-j*.09-l*.045+9)%1;r=u<.5?.5*vai(u/.5):u<.6?.5*(1-((u-.5)/.1)**2):-.05*Math.sin((u-.6)/.4*3.14);px0=39;py0=6;bate=u>.6?(u-.6)/.4:0}
      else if(i===1){const h=Math.sin(m*3+ph);sy=1+h*.035;sx=1-h*.025;r=Math.sin(m*1.5+ph)*.05}
      else if(i===2){sy=1+Math.sin(m*34+ph)*.016;sx=1-Math.sin(m*34+ph)*.007;r=Math.sin(m*21+ph)*.009}
      else if(i===3){const h=Math.sin(m*5+ph);sy=1+h*.03;sx=1-h*.02}
      else if(i===4||i===6){const v=i===4?5.5:3.2,h=Math.abs(Math.sin(m*v+ph));uy-=h*3;const q=Math.max(0,.3-h)*.3;sy=1-q;sx=1+q*.7;r=i===4?Math.sin(m*v+ph)*.05:0}
      else if(i===5){r=Math.sin(m*2.4+ph)*.045;sy=1+Math.abs(Math.sin(m*2.4+ph))*.02}
      else if(i===7){const h=Math.sin(m*2.6+ph);ux+=h*1.6;uy-=2.5+h*2.4;r=Math.sin(m*1.7+ph)*.06;py0=24}
      else if(i===8){uy+=Math.sin(m*1.6+ph)*2.6-2;r=Math.sin(m*1.1+ph)*.16;py0=24}
      else if(i===9){r=-m*1.1-ph;uy-=2;py0=24}
      else if(i===10){const h=Math.sin(m*3.4+ph);sy=1+h*.03;sx=1-h*.02}
      else if(i===11)r=Math.sin(m*1.6+ph)*.02;
      else if(i===12){const v=(m*.22+ha(k))%1;if(v>.82){r=Math.sin(m*46+ph)*.05;uy-=Math.sin((v-.82)/.18*3.14)*2.5}}/* de vez em quando ela viaja */
      else{const h=Math.sin(m*2.4+ph);sy=1+h*.025;sx=1-h*.03}
      const TM=Math.min(TG[i],mx),s=TM/TG[i],nb=nasc[i][k];if(nb!=null){const z=(t-nb)/.45;if(z<0)continue;if(z<1)uy-=(z<.6?(1-(z/.6)**2)*40:Math.sin((z-.6)/.4*3.14)*5);else nasc[i][k]=null}
      if(i!==9&&i!==8){x.fillStyle='#0004';x.fillRect(ux+12-TM*.36,lg[1]+22,TM*.72,2)}
      {const z=DP*L2,T0=Math.round(TM*z),ox=ux+12-TM/2,oy=chao?uy+25-TM:uy+12-TM/2,e=T0/z/48,q=v=>Math.round(v*z)/z,des=(c,a=0,ax=0,ay=0,f=1)=>{x.save();if(a||f!==1){x.translate(ax*e,ay*e);x.rotate(a);x.scale(f,f);x.translate(-ax*e,-ay*e)}x.drawImage(tam(c,T0),0,0,T0/z,T0/z);x.restore()};
        x.save();x.imageSmoothingEnabled=true;x.translate(q(ox+px0*e),q(oy+(chao?PE0[i]*e:0)+py0*e));if(r)x.rotate(r);if(sx!==1||sy!==1)x.scale(sx,sy);x.translate(-px0*e,-py0*e);
        if(i===4){des(ARTE.g4p,m?(u=>u<.6?-.75*vai(u/.6):u<.72?-.75+1*((u-.6)/.12)**2:.25*(1-vai((u-.72)/.28)))(cic(.9)):0,31,25);des(ARTE.g4)}
        else if(i===7){if(m)des(ARTE.g7f,0,18,33,.85+.22*Math.sin(m*31+k*2)+.1*Math.sin(m*53+k));des(ARTE.g7)}
        else if(i===11&&m){des(ARTE.g11b);x.save();x.translate(0,Math.sin(m*1.9+ph)*3*e);des(ARTE.g11p,Math.sin(m*1.1+ph)*.45,23.5,24.5);x.restore()}
        else if(i===12&&m){des(ARTE.g12b);const v=(m*.22+ha(k))%1,a=(v>.82?m*26:m*1.2)+ph;x.fillStyle='#4a2212';for(const[g,l,w]of[[a,4.6,1.3],[a/12,3.2,1.7]]){x.save();x.translate(23.7*e,31.7*e);x.rotate(g);x.fillRect(-w*e/2,-l*e,w*e,(l+.8)*e);x.restore()}}
        else if(i===13&&m){x.save();x.translate(0,(Math.sin(m*1.7+ph)*1.4-.8)*e);des(ARTE.g13p,Math.sin(m*.8+ph)*.2,23,13,1+Math.sin(m*2.3+ph)*.05);x.restore();des(ARTE.g13b);x.globalAlpha*=.55+.45*Math.sin(m*5+ph);x.save();x.translate(0,Math.sin(m*1.3+ph)*1.2*e);des(ARTE.g13s);x.restore();x.globalAlpha=1}
        else des(SG[i]);
        x.restore();
        if(bate&&bate<.8){x.fillStyle='#5c3823';for(let j=0;j<4;j++){const v=bate/.8;x.fillRect(q(ox+15*e+(j-1.5)*7*v),q(uy+23-(7+j%2*4)*4*v*(1-v)),1.6,1.6)}}}
      if(S.gre&&k%(R0===2?2:3)===1){const c=Math.round(22*s*DP*L2)/DP/L2;x.drawImage(tam(ARTE.pgre,Math.round(c*DP*L2)),ux+5,uy+25-TM-c*.6-(calm?0:Math.abs(Math.sin(t*5+k))*4),c,c)}
      if((i===3||i===2)&&m&&k%(R0-1)===0){const u=(m*.8+ha(k))%1;x.globalAlpha=1-u;x.drawImage(FU,ux+(i===3?8+k%4:4)+u*4,uy-(i===3?4:0)-u*13,4+u*5,4+u*5);x.globalAlpha=1}
      if(i===5&&m&&k%3===0){const u=(m*.5+ha(k))%1;x.globalAlpha=1-u;x.fillStyle='#fff3a0';x.fillRect(ux+10+Math.sin(u*9)*2,uy-u*12,2,4);x.fillRect(ux+10+Math.sin(u*9)*2,uy-u*12,4,1);x.globalAlpha=1}}
  }}
let q0=0;function quadro(ms){requestAnimationFrame(quadro);if(!started)return;folego(ms);const t=ms/1000;
  if($('asc').className)return;/* a árvore cobre a tela toda: não gasta bateria com o que ninguém vê */
  /* o palco só corre a 60 quadros logo depois de um toque ou com o mouse em cima; parado, metade disso não se nota */
  const vivo=ms-ultT<900||Math.abs(sq0)>.01,d=Math.min(.12,t-q0);if(t-q0>=(vivo?PAL_A:PAL_P)[eco]-.003||t<q0){q0=t;try{palco(t,d)}catch(e){falha(e,'palco')}}
  try{lavoura(t)}catch(e){falha(e,'lavoura')}
  mostra=mostra<0||Math.abs(S.b-mostra)<1?S.b:mostra+(S.b-mostra)*.17;set('nb',F(mostra))}
const med=()=>{const DR=devicePixelRatio||1;DP=DR;L2=Math.round(2*DP)/DP;for(const[n,v]of[['--u',2],['--u1',1.55],['--u3',3]])document.documentElement.style.setProperty(n,Math.max(1,Math.round(v*DR))/DR*24+'px');if(eco>1&&DR>1){DP=DR/2;L2=Math.max(1,Math.round(2*DP))/DP}W=$('stage').clientWidth;H=$('stage').clientHeight;cv.width=Math.round(W*DP);cv.height=Math.round(H*DP);cena()};
matchMedia('(max-width:759px)').addEventListener('change',()=>{if(started)build()});
const obs=new ResizeObserver(med);obs.observe($('stage'));
addEventListener('pointermove',e=>{const r=$('pot').getBoundingClientRect();olX=Math.max(-1,Math.min(1,(e.clientX-r.x-r.width/2)/160));olY=Math.max(-1,Math.min(1,(e.clientY-r.y-r.height/2)/160))},{passive:true});
addEventListener('pointerdown',e=>{const r=$('pot').getBoundingClientRect();olX=Math.max(-1,Math.min(1,(e.clientX-r.x-r.width/2)/80));olY=Math.max(-1,Math.min(1,(e.clientY-r.y-r.height/2)/80))},{passive:true});
requestAnimationFrame(quadro);

