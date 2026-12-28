/* ---------- DICAS DO COMEÇO ---------- */
const cel=()=>matchMedia('(max-width:759px)').matches;
const PASSOS=[[()=>S.g[0]>0||S.b>=15,'Toque na batata. Junte 15.',()=>'#pot'],
[()=>S.g[0]>0,'Já dá para uma enxada. Ela colhe sozinha. Compre na Loja.',()=>cel()&&aba!=='loja'?'#nav [data-t=loja]':cel()&&lj?'[data-k=L0]':'[data-k=g0]'],
[()=>S.u.luva,'Batata paga tudo aqui. Junte 40 e compre a Luva de jardim em Loja, Melhorias.',()=>S.b<40?(aba?'':'#pot'):cel()&&aba!=='loja'?'#nav [data-t=loja]':lj||!cel()?'[data-k=uluva]':'[data-k=L1]'],
[()=>S.g[1]>0,'Isso é tudo. O próximo passo é um vizinho aposentado.',()=>'']];
const dica=()=>PASSOS[S.tut]?.[1]||'';
function tutor(){while(PASSOS[S.tut]?.[0]()){S.tut++;toca('ok')}const q=PASSOS[S.tut]?.[2]();document.querySelectorAll('.aqui').forEach(e=>q&&e.matches(q)||e.classList.remove('aqui'));if(q)document.querySelector(q)?.classList.add('aqui')}

