/* ---------- TELA DE NOVIDADES ---------- */
/* abre sozinha uma vez depois de cada atualização, só para quem já jogava, e fica guardada nas opções */
function telaNovidades(){const v=S.vn;S.vn=NOVI[0][0];save();
  janela(`<button class="x" data-e="0" aria-label="Fechar">×</button><h2>Novidades</h2><div id="nvs">${NOVI.map(n=>`<section class="${n[0]>v?'nv':''}"><div class="nvi">${n[4]()}</div><div><h3>${n[3]}</h3><small>Versão ${n[1]}, ${n[2]}</small></div><ul>${n[5].map(i=>`<li><b class="t${i[0]}">${TPN[i[0]]}</b> ${i[1]}</li>`).join('')}</ul></section>`).join('')}</div>`,[['Entendi',null,'y']]);$('dlg').scrollTop=0}
/* espera a vez: não passa por cima de outra janela, da árvore nem da cena de era */
function temNovidade(){if(S.vn<NOVI[0][0]&&S.tut>=PASSOS.length&&!S.asc&&!$('dlg').open&&!emCena&&!$('fim').className&&!D&&!document.hidden)telaNovidades()}
