/* ---------- PÁGINA DE NOVIDADES ---------- */
/* abre sozinha uma vez depois de cada atualização, só para quem já jogava, e fica guardada nas opções */
function telaNovidades(){const v=S.vn;S.vn=NOVI[0][0];save();
  janela(`<nav id="nvb"><button class="x" data-e="0" aria-label="Fechar">×</button><button data-w="-1" aria-label="Notícia anterior">▲</button><button data-w="1" aria-label="Próxima notícia">▼</button></nav><div id="nvs">${NOVI.map((n,i)=>`<article><div class="cap k${i?1:0}">${n[4]()}</div><header><p><b>Novidades</b> Publicado em ${n[2]}${n[0]>v?'<em class="nv">Novo</em>':''}</p><h2>${n[3]}</h2></header><div class="txt"><p>${n[5]}</p>${TPN.map((t,k)=>{const l=n[6].filter(x=>x[0]===k);return l.length?`<h3>${t}</h3><ul>${l.map(x=>`<li>${x[1]}</li>`).join('')}</ul>`:''}).join('')}<small>Versão ${n[1]}</small></div></article>`).join('')}</div>`,[['Fechar',null]])}
/* setas pulam de notícia em notícia; tocar fora da página fecha */
$('dlg').addEventListener('click',e=>{if(!$('nvs'))return;if(e.target===$('dlg')){$('dlg').close();return}
  const b=e.target.closest('[data-w]');if(!b)return;const r=document.querySelector('#dlg .rol'),T=[...document.querySelectorAll('#nvs article')].map(a=>a.offsetTop-$('nvs').offsetTop),y=r.scrollTop,
    a=b.dataset.w>0?T.find(t=>t>y+8)??r.scrollHeight:T.findLast(t=>t<y-8)??0;r.scrollTo({top:a,behavior:calm?'auto':'smooth'})});
/* espera a vez: não passa por cima de outra janela, da árvore nem da cena de era */
function temNovidade(){if(S.vn<NOVI[0][0]&&S.tut>=PASSOS.length&&!S.asc&&!$('dlg').open&&!emCena&&!$('fim').className&&!D&&!document.hidden)telaNovidades()}
