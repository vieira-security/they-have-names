/* ---------- CARNAVAL ---------- */
/* temporada: enfeita a cena e solta a batata foliã, que traz peças da fantasia. As peças ficam para sempre */
const FANT=[['conf','Saco de confete','Vai aparecer confete na sua casa até agosto.'],['serp','Serpentina','Ninguém sabe desenrolar com dignidade.'],['tamb','Tamborim','Pequeno, agudo e sem botão de volume.'],['surd','Surdo','Você sentiu no peito. O vizinho também.'],['apit','Apito do mestre','Todas param. Uma continua. É sempre a mesma.'],['esta','Estandarte','Bordado à mão por quem não tem mão.'],['sand','Sandália de samba','Tamanho único. Batata não tem pé.'],['trio','Trio elétrico','Só toca uma música. Você já sabe qual.'],['masc','Máscara','Ela continua sendo uma batata. Ninguém nota.'],['coro','Coroa do rei','Mandato de quatro dias.'],['asas','Asas de plumas','Não voa. Já tentaram.'],['somb','Sombrinha de frevo','Protege do sol, da chuva e de conversa.']];
let CARv=0,CARt=0;const carnaval=()=>{const n=Date.now();if(n-CARt>2e4||n<CARt){CARt=n;CARv=Core.inCarnival(new Date)?1:0}return CARv};
const nFan=()=>Object.keys(S.cn).length,bFan=()=>1+.01*nFan()+(nFan()===FANT.length?.03:0);
const icoF=(n,c='')=>`<i class="cnv ${c}" style="--f:${n}"></i>`;
EV.fol=icoF(12);
/* as peças grandes do cenário só são baixadas na temporada */
let CEN=null;const enfeita=()=>carnaval()&&!S.ce&&S.rv.era,cenCar=()=>{if(!CEN){CEN=new Image;CEN.src=$('app').dataset.raiz+'carnaval-2.png'}return CEN.complete&&CEN.naturalWidth?CEN:0};
const PC=[[94, 28], [94, 70], [94, 83], [94, 67]];
const peca=(i,x,y,s)=>{const[w,h]=PC[i];X.drawImage(CEN,i*100,i?96-h:0,w,h,sn(x),sn(y),w*s,h*s)};
const CORC=['#f6c63c','#d23c28','#7fa32c','#2fb0a6'],CF=[];let yBan=0;
/* atrás da batata: bandeirinhas embaixo do placar e o desfile passando no horizonte */
function carnavalFundo(t,d){if(!enfeita()||!cenCar())return;const s=P/2;
  if(!yBan){const a=$('alv').getBoundingClientRect(),b=$('stage').getBoundingClientRect();yBan=a.bottom-b.top+4}
  const w=PC[0][0]*s-P,n=Math.ceil(W/w)+1,x0=(W-n*w)/2;for(let i=0;i<n;i++)peca(0,x0+i*w,yBan+(calm?0:Math.round(Math.sin(t*1.4+i)*.6)*s),s);
  const L=W+PC[1][0]*s*2.4,x=calm?W*.02:W-(t*16)%L+PC[1][0]*s*.2,y=(chao+3)*P-PC[1][1]*s+(calm?0:Math.round(Math.abs(Math.sin(t*3.2))*-1.6)*s);peca(1,x,y,s)}
/* na frente: confete caindo */
function carnavalFrente(t,d){if(calm||!enfeita())return;const n=W>500?44:28;while(CF.length<n)CF.push({x:R()*W,y:-R()*H,v:28+R()*34,f:R()*6,c:pick(CORC)});
  for(const o of CF){o.y+=o.v*d;if(o.y>H){o.y=-8;o.x=R()*W}X.fillStyle=o.c;const k=Math.sin(t*4+o.f);X.fillRect(sn(o.x+Math.sin(t*1.3+o.f)*7),sn(o.y),sn(P*1.5),sn(P*(k>0?1.5:.75)))}}
/* chapeuzinho de festa na plateia */
function chapeu(x,y,i){if(!enfeita())return;const s=P/2,c=CORC[i%4],b=CORC[(i+1)%4];for(let l=0;l<9;l++){const w=l+3;X.fillStyle=K;X.fillRect(sn(x-w/2*s-s),sn(y-22*s+l*s),w*s+2*s,s);X.fillStyle=l%4<2?c:b;X.fillRect(sn(x-w/2*s),sn(y-22*s+l*s),w*s,s)}X.fillStyle='#f6c63c';X.fillRect(sn(x-1.5*s),sn(y-24*s),3*s,3*s)}
function folia(){if(!carnaval())return;const a=new Date().getFullYear();if(S.rv.era&&S.ca<a){S.ca=a+(new Date().getMonth()>10?1:0);if(started)diz('O Carnaval começou','Batatas foliãs estão soltas. Pegue uma e ela pode deixar uma peça da fantasia.')}if(S.rv.era&&Core.isAshWednesday(new Date))S.cz=1}
/* devolve o que a foliã deixou */
function pegaFolia(p){S.cf++;const m=Math.max(60,p*90)*(1+.1*nsu('i3'));add(m);const L=FANT.filter(x=>!S.cn[x[0]]);
  if(L.length&&(S.cf===1||R()<Core.costumeChance(nFan()))){const x=pick(L);S.cn[x[0]]=1;diz(x[1],x[2]+' Produção +1% para sempre.');if(aba==='fol')folha()}else diz('Batata foliã','Passou, dançou e deixou '+f(m)+' batatas.')}
const listaFolia=()=>!carnaval()&&!nFan()?'':`<div class="cnt"><i class="arc"></i></div><h2>Carnaval: ${nFan()} de ${FANT.length} peças</h2><p>${carnaval()?'A batata foliã passa voando e às vezes deixa uma peça.':'As foliãs voltam no próximo Carnaval.'} Cada peça dá +1% de produção para sempre, e a fantasia completa dá mais 3%.</p><div class="fan">${FANT.map((x,i)=>`<div class="${S.cn[x[0]]?'':'off'}">${icoF(i)}<b>${S.cn[x[0]]?x[1]:'???'}</b></div>`).join('')}</div>${carnaval()?`<button class="b ${S.ce?'':'y'}" data-k="ofes">Enfeites: ${S.ce?'desligados':'ligados'}</button>`:''}`;
