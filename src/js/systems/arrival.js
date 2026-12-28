
/* ---------- MUDANÇA DE ENDEREÇO ---------- */
/* o navegador guarda o jogo por endereço: a página do endereço antigo manda a fazenda depois do #, que não sai do aparelho */
const VEIO='thn-veio';
function chegada(){const m=/^#fazenda=(BATATA1\.[\w+/=]+)$/.exec(location.hash);if(!m)return null;history.replaceState(null,'',location.pathname+location.search);
  try{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].slice(8)),c=>c.charCodeAt(0)))),n=limpo(o);if(!n)return null;
    const q=typeof o.last==='number'&&o.last>0?Math.min(o.last,Date.now()):Date.now();if(q<=+(localStorage.getItem(VEIO)||0))return null;
    n.last=q;if(typeof o.m==='number'&&o.m>0&&isFinite(o.m))n.b+=o.m;if(o.uv==null){n.uv=n.gv=1;n.cv=1e6}return n}catch{return null}}
function recebe(n){try{localStorage.setItem('batata-clicker',JSON.stringify(n));localStorage.setItem(VEIO,n.last);return true}catch{return false}}
function duasFazendas(n){const linha=o=>'<p><b>'+esc(o.nome)+'</b><br>'+f(o.all)+' batatas</p>';
  janela('<h2>Você tem duas fazendas</h2><p>Esta já estava aqui:</p>'+linha(S)+'<p>Esta veio do endereço antigo:</p>'+linha(n)+'<p>Só uma pode ficar.</p>',
    [['Ficar com a daqui',()=>{try{localStorage.setItem(VEIO,n.last)}catch{}}],['Usar a que veio',()=>{recebe(n);S=n;limpa();cena();abre('');build();icoSom();save();diz('Mudança feita','As batatas chegaram bem da viagem.')},'y']])}
