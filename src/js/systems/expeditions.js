/* ---------- EXPEDIÇÕES: tempo de relógio, contam com o jogo fechado ---------- */
/* [id, destino, frase, segundos, era, quanto rende vender (fração do tempo de viagem), segundos de produção em dobro, achados] */
const EXP=[['man','Reino da Mandioca','Missão de paz. Levem bolo.',1800,5,.3,900,[['m0','Farofa diplomática','Um saco lacrado. Dentro, farofa e um pedido de desculpas.'],['m1','Coroa de tapioca','Era do rei. Ele ainda não sabe.'],['m2','Tratado de paz frito','Assinado dos dois lados. Com gordura.']]],
['fun','Centro da Terra','É só seguir reto. Para baixo.',14400,5,.2,3600,[['f0','Pedra que ronca','Ronca de noite. De dia, finge que é pedra.'],['f1','A raiz mais velha','Ela perguntou em que ano estamos e suspirou.'],['f2','Carta de um tatu','"Parem de cavar. Atenciosamente."']]],
['mar','Marte','O solo é ruim. Elas já têm um plano.',28800,6,.15,5400,[['a0','Poeira vermelha','O laboratório confirmou: é colorau.'],['a1','Bandeira de outra batata','Alguém chegou antes. A letra é igual à sua.'],['a2','Ovo morno','Na volta, ninguém quis sentar perto.']]],
['fim','Beira do universo','Tem um parapeito. Não encostem.',72000,7,.12,10800,[['u0','Casca do céu','Soltou sozinha. Dá para ver luz do outro lado.'],['u1','Garfo gigante','Estava encostado no universo. Esperando.'],['u2','Recado do cozinheiro','"Volto em quinze bilhões de anos. Não mexer."']]]];
const DIARIO=['Todas a bordo. Uma esqueceu o casaco.','"Já chegamos?", perguntou a do fundo. É a quarta vez.','Acharam um atalho. Não era um atalho.','Estão cantando. Só sabem três músicas.','Avistaram alguma coisa. Ela avistou de volta.','Estão voltando. A contagem deu uma a mais.'];
const RELIQ=EXP.flatMap(e=>e[7]),nMu=()=>Object.keys(S.mu).length;
const tempo=s=>{const m=Math.ceil(s/60);return m<2?'1 min':m<60?m+' min':m<2880?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):Math.floor(m/1440)+' dias'};
const falta=()=>Math.max(0,(S.ex.f-Date.now())/1000);
const dur=e=>e[3]*(tem('e1')?.7:1);
function parte(i){const e=EXP[i];if(S.ex||!e||e[4]>S.era)return 0;const novas=[0,1,2].filter(j=>!S.mu[e[7][j][0]]);S.ex={d:i,i:novas.length&&(tem('e3')||R()<.8)?pick(novas):R()*3|0,f:Date.now()+dur(e)*1000,v:0};diz('Boa viagem',DIARIO[0]);return 1}
function volta(){if(S.ex&&!S.ex.v&&!falta()){S.ex.v=1;diz('Elas voltaram','A expedição chegou e trouxe alguma coisa. Abra a mala, lá em cima.');toca('era');build();save()}}
function boxExp(){let h='<div id="exp"><div class="ma">'+img(ARTE.mala)+'<h2>Expedições</h2></div>';
  if(S.ex){const e=EXP[S.ex.d];h+=S.ex.v||!falta()?`<p>A turma voltou: ${e[1]}. Tem alguma coisa se mexendo na mala.</p><button class="b y" data-k="erec">Abrir a mala</button>`:`<p><b>${e[1]}</b></p><span class="g"><i id="exb"></i></span><p id="ext"></p><p id="exd"></p>`}
  else if(S.era<5)h+='<p>As expedições abrem na Era 6. As peças do museu ficam com você em todas as vidas.</p>';
  else h+=`<p>Mande uma turma e volte depois. O tempo passa mesmo com o jogo fechado.</p>`+EXP.map((e,i)=>e[4]<=S.era?card('e'+i,e[1],e[2],tempo(dur(e))):e[4]===S.era+1?`<div class="c off"><h3>???</h3><span class="p">Era ${e[4]+1}</span></div>`:'').join('');
  return h+`<h2>Museu: ${nMu()} de ${RELIQ.length}</h2><p>Cada peça rende +${2+tem('p10')}% de produção para sempre.</p><div id="mus">${RELIQ.map(r=>`<span class="${S.mu[r[0]]?'':'sb'}" ${S.mu[r[0]]?`title="${r[1]}"`:''}>${RI[r[0]]}</span>`).join('')}</div></div>`}
function abreMala(){if(!S.ex||falta())return;const x=S.ex,e=EXP[x.d],r=e[7][x.i],g=segs(e[3]*e[5]*(1+tem('e2'))),tem1=S.mu[r[0]];
  janela(`${RI[r[0]]}<h2>${r[1]}</h2><p class="ce">${r[2]}</p><div id="dsl">${[['v','Vender','Rende '+f(g)+' batatas agora.'],['d','Usar na lavoura',`Produção em dobro por ${tempo(e[6]*(1+tem('e4')))}, com o jogo aberto.`],tem1?null:['g','Guardar no museu',`+${2+tem('p10')}% de produção para sempre.`]].filter(Boolean).map(o=>`<button class="op" data-m="${o[0]}"><span>${o[1]}<small>${o[2]}</small></span></button>`).join('')}</div>${tem1?'<p class="ce">O museu já tem uma igual. As duas se odeiam.</p>':''}`,[['Decidir depois',null]]);
  acoes.mala=o=>{if(S.ex!==x)return;S.ex=null;if(o==='v'){add(g);diz('Vendido','Rendeu '+f(g)+' batatas. O comprador não fez perguntas.')}else if(o==='d'){efeito('Achado',2,e[6]*(1+tem('e4')));diz('Na lavoura',r[1]+' agora trabalha para você.')}else{S.mu[r[0]]=1;diz('Peça nova no museu',r[1]+'. Favor não tocar. Ela também não gosta.')}toca('ach');build();save()}}
$('dlg').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b&&acoes.mala){const a=acoes.mala;$('dlg').close();a(b.dataset.m)}});
/* peças do museu, em 24 por 24 */
const R24={m0:A=>{A.p([[6,7],[18,7],[22,20],[19,23],[5,23],[2,20]],CR[1]);A.p([[6,7],[10,7],[7,23],[5,23],[2,20]],CR[0]);A.r(6,5,12,3,VM[1]);A.e(12,16,4,4,AM[1])},
m1:A=>{A.p([[2,6],[7,12],[12,3],[17,12],[22,6],[20,20],[4,20]],CR[0]);A.r(4,17,16,4,CR[2]);A.r(7,18,2,2,VM[1]);A.r(11,18,2,2,AM[1]);A.r(15,18,2,2,VM[1])},
m2:A=>{A.r(4,3,16,18,CR[0]);A.r(2,2,20,3,CR[2]);A.r(2,19,20,3,CR[2]);A.r(7,8,10,1,MA[2]);A.r(7,11,8,1,MA[2]);A.e(16,16,3,3,AM[1])},
f0:A=>{A.s(12,14,10,8,FE,.06);A.r(6,13,4,1,K);A.r(14,13,4,1,K);A.r(10,17,4,2,K)},
f1:A=>{A.p([[8,2],[16,2],[17,10],[13,23],[11,16],[6,22],[8,11]],MA[1]);A.p([[8,2],[11,2],[10,12],[8,18],[8,11]],MA[0]);A.l(16,8,21,13,MA[1],2);A.l(8,8,3,12,MA[1],2)},
f2:A=>{A.r(2,5,20,14,CR[0]);A.l(2,5,12,13,MA[2],1);A.l(21,5,12,13,MA[2],1);A.e(12,14,3,3,VM[1])},
a0:A=>{A.r(7,2,10,4,MA[2]);A.p([[7,6],[17,6],[20,11],[20,22],[4,22],[4,11]],FE[0]);A.r(5,13,14,8,VM[1]);A.r(5,13,14,2,VM[0])},
a1:A=>{A.r(5,2,2,21,FE[2]);A.p([[7,3],[22,5],[18,9],[22,14],[7,13]],VM[1]);A.s(13,8.5,3.4,2.8,PO,0)},
a2:A=>{A.e(12,13,8,10,CR[0]);A.e(10,11,4,6,'#fff');A.e(16,9,2,2,VM[1]);A.e(9,18,2,2,VM[1]);A.e(15,17,1.5,1.5,VM[1])},
u0:A=>{A.p([[3,8],[9,2],[20,4],[22,14],[14,22],[5,18]],PO[2]);A.p([[6,9],[10,5],[18,6],[19,13],[13,18],[7,15]],'#2d2740');A.d(10,9,'#fff');A.d(15,8,'#fff');A.d(13,13,'#fff');A.d(9,13,AM[1])},
u1:A=>{for(const x of[6,11,16])A.r(x,1,2,9,FE[1]);A.r(6,9,12,4,FE[1]);A.r(10,12,4,11,FE[1]);A.r(10,12,1,11,FE[0])},
u2:A=>{A.r(4,3,16,18,AM[0]);A.r(4,3,16,4,AM[1]);A.r(7,10,10,1,K);A.r(7,13,8,1,K);A.r(7,16,9,1,K)}};
const RI={};for(const k in R24)RI[k]=img(px(24,24,R24[k]));
