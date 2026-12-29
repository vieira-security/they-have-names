/* ---------- JANELAS ---------- */
let acoes=[];function janela(h,bt){acoes=bt.map(b=>b[1]);const d=$('dlg');d.innerHTML=`<div class="rol">${h}</div><div class="row">${bt.map((b,i)=>`<button class="b ${b[2]||''}" data-e="${i}">${b[0]}</button>`).join('')}</div>`;if(!d.open)d.showModal()}
$('dlg').onclick=e=>{const b=e.target.closest('[data-e]');if(b){const a=acoes[+b.dataset.e];if(!a||a()!==false)$('dlg').close()}};
function telaNome(){janela('<h2>Nome da fazenda</h2><input id="nm1" maxlength="24" aria-label="Nome da fazenda" autocomplete="off">',[['Sortear',()=>{$('nm1').value=pick(NOMES);return false}],['Salvar',()=>{S.nome=$('nm1').value.trim()||S.nome;save();draw()},'y']]);$('nm1').value=S.nome}
function telaApagar(){janela('<h2>Apagar tudo?</h2><p>Some com batatas, sementes, árvore e conquistas. Não dá para desfazer.</p>',[['Apagar',()=>{const a=S.snd,b=S.mus,c=S.tq;S=novo();S.snd=a;S.mus=b;S.tq=c;limpa();cena();abre('');build();save();diz('Terra nova','Nenhuma batata lembra de você.')}],['Voltar',null,'y']])}

