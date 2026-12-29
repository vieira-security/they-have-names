/* ---------- BATATA DE OURO ---------- */
/* uma por dia, no tempo de verdade: cresce com o jogo fechado e atravessa as vidas. Madura, espera a pessoa colher */
const idadeO=()=>Math.max(0,(Date.now()-S.op)/1000),faseO=()=>Core.goldStage(idadeO()),faltaO=()=>Math.max(0,Core.GOLD_GROWS-idadeO()),nol=i=>S.ol[i]||0;
const imgO=(n,c='')=>`<i class="our ${c}" style="--f:${n}"></i>`;
let faseV=-1;
function canteiro(){
  if(!S.rv.our)return;
  /* relógio do aparelho voltou para trás: recomeça de agora, em vez de esperar anos */
  if(!S.op||S.op>Date.now())S.op=Date.now();
  const n=faseO();if(n!==faseV){if(n===2&&faseV>=0)diz('Batata de ouro madura','Ela esperou um dia por você. Toque nela para colher.');faseV=n;$('our').innerHTML=imgO(n)+'<em id="ort"></em>';cls($('our'),'ok',n===2)}
  set('ort',n===2?'Colher':tempo(faltaO()));
}
function telaOuro(){const n=faseO(),L=GEN.map((g,i)=>i).filter(i=>GEN[i][4]<=S.era||S.g[i]||nol(i)),y=document.querySelector('#dlg .rol')?.scrollTop,ab=$('dlg').open;
  janela(`${imgO(n,'gd')}<h2>Batata de ouro</h2><p class="ce" id="orx">${n===2?'Madura e brilhando.':`${n?'Crescendo':'Brotando'}. Fica pronta em ${tempo(faltaO())}, mesmo com o jogo fechado.`}</p>${n===2?'<button class="b y" data-z="c">Colher</button>':''}<p class="ce">Você tem <b id="orq">${S.oq}</b>. Use para subir o nível de um gerador: cada nível dá mais 1% de produção a ele, para sempre.</p><div id="orl">${L.map(i=>{const c=Core.goldCost(nol(i)),q=S.oq>=c;return `<button class="op" data-z="${i}" ${q?'':'disabled'}>${IC[i]}<span>${GEN[i][0]}<small>${nol(i)?`Nível ${nol(i)}, +${nol(i)}%`:'Sem nível'}</small></span><b>${c} ${imgO(2,'mi')}</b></button>`}).join('')}</div>`,[['Voltar',null]]);
  if(ab)document.querySelector('#dlg .rol').scrollTop=y}
function colheO(){if(faseO()<2||!S.op)return 0;S.oq++;S.oc++;S.op=Date.now();faseV=-1;return 1}
function sobeO(i){const c=Core.goldCost(nol(i));if(!GEN[i]||S.oq<c)return 0;S.oq-=c;S.ol[i]=nol(i)+1;return 1}
$('our').onclick=()=>{if(S.asc||!S.rv.our)return;toca('ok');telaOuro()};
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b||b.disabled)return;const ok=b.dataset.z==='c'?colheO():sobeO(+b.dataset.z);toca(ok?'melhora':'nao');if(ok){save();build();telaOuro()}});
