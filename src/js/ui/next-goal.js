/* ---------- PRÓXIMA META: o que comprar e em quanto tempo ---------- */
const ritmo=()=>ren()*humor()*(S.des==='greve'?.5:S.gre?1-pg()/100:1);
function proxima(){const l=UPS.filter(x=>!S.u[x[0]]&&vis(x)).map(x=>[x[3],x[1],'u',x[0]]);GEN.forEach((g,i)=>{if(g[4]<=S.era&&!S.g[i])l.push([cost(i),g[0],'g',i])});if(S.era>=3&&S.d<6)l.push([dirC(),DIR[S.d][0],'d']);
  const ja=l.filter(x=>x[0]<=S.b).sort((a,b)=>b[0]-a[0])[0];return ja||l.sort((a,b)=>a[0]-b[0])[0]||null}
let metaT=-1e9,metaX=null;
function mostraMeta(){const n=performance.now();if(n-metaT<900)return;metaT=n;const e=$('alv'),r=ritmo(),x=metaX=S.tut>=PASSOS.length&&S.rv.era?proxima():null;let t='';
  if(x)t=x[0]<=S.b?'Já dá: '+x[1]:r>0?x[1]+' em '+tempo((x[0]-S.b)/r):'';else if(S.rv.era&&r>0&&!(S.fim&&S.era===7))t=(S.era<7?'Era '+(S.era+2):'O fim')+' em '+tempo((meta(S.era+1)-S.run)/r);
  set('alv',t);cls(e,'ja',x&&x[0]<=S.b)}
function vaiMeta(){const x=metaX;if(!x)return;if(x[2]==='d'){if(aba!=='mid')abre('mid');return}lj=x[2]==='u'?1:0;if(lj)sel=x[3];abre('loja');build();toca('ok')}
