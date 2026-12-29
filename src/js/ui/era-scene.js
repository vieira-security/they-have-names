/* ---------- CENA DE TROCA DE ERA ---------- */
let emCena=0,ultCena=-1e9;
function cenaEra(e){/* com os poderes da árvore, as primeiras eras passam em segundos: a cena cheia só aparece uma vez a cada 20 s */
  if(!started||calm||performance.now()-ultCena<2e4){cena();return}ultCena=performance.now();emCena=1;const c=$('cen');c.innerHTML=`<i></i><i></i><div>${img(grande(e,2,0))}<h2>Era ${e+1}</h2><b>${ERAS[e].n}</b><p>${esc(ERAS[e].s)}</p></div>`;c.className='on';
  setTimeout(cena,420);setTimeout(()=>c.className='on sai',2900);setTimeout(()=>{c.className='';c.innerHTML='';emCena=0},3350)}
/* PREPARO: deixa pronto, aos pedacinhos, o que seria desenhado de surpresa no meio do jogo (cenários, batatas de cada era e os tamanhos da plantação) */
let prT=0;function prepara(){clearTimeout(prT);const fila=[];
  for(let i=0;i<8;i++){const e=(S.era+i)%8;fila.push(()=>{if(W)fundoDe(e,Math.ceil(W/P),Math.ceil(H/P),chao)},()=>grande(e,2,0))}
  const partes={4:['g4p','g4'],7:['g7f','g7'],11:['g11b','g11p'],12:['g12b'],13:['g13p','g13b','g13s']};
  GEN.forEach((_,i)=>FILAS.forEach(q=>{for(const c of partes[i]?partes[i].map(k=>ARTE[k]):[SG[i]])fila.push(()=>tam(c,Math.round(Math.min(TG[i],q[2])*DP*L2)))}));
  const vez=()=>{const t=performance.now();while(fila.length&&performance.now()-t<4)fila.shift()();if(fila.length)prT=setTimeout(vez,50)};prT=setTimeout(vez,400)}
