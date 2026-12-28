/* ---------- TOQUE ---------- */
const colhe=(x,y)=>{const mudo=S.des==='dedo'&&S.g.some(x=>x),cr=!mudo&&R()<.04+efs().cr,n=clique()*(cr?10+efs().cx:1),q=$('stage').getBoundingClientRect();add(n);S.clk++;S.cv++;ocioso=0;if(cr){S.crt++;if(++c3s>2)S.c3=1}else c3s=0;S.mr+=n;estouro(x-q.x,y-q.y,n,cr);toca(cr?'critico':'clique');
  ultT=performance.now();if(!mudo&&quente<=0&&frio<=0){combo+=.0125*(1+efs().qe);if(combo>=1){combo=0;quente=QD();frio=FRIO();S.qt++;toca('ach');if(S.qt<4||S.qt%10===0){diz('Batata quente',`Toque x3 e produção +${50+efs().qp*100}% por ${QD()} segundos. Depois ela precisa esfriar.`);falou=0}}}};
$('pot').onpointerdown=e=>{if(e.button===0){liga();colhe(e.clientX,e.clientY)}};
$('pot').onclick=e=>{if(e.detail===0){const r=$('pot').getBoundingClientRect();colhe(r.x+r.width/2,r.y+r.height/3)}};
$('pot').onkeydown=e=>{if(e.repeat)e.preventDefault()};
for(const i of['loja','mid','fol'])$(i).onclick=e=>{const b=e.target.closest('[data-k]');if(b)act(b.dataset.k)};
$('loja').onmouseover=e=>{const b=e.target.closest('#ups [data-k]');if(b&&matchMedia('(hover:hover)').matches&&b.dataset.k.slice(1)!==sel){sel=b.dataset.k.slice(1);loja();draw()}};
for(const i of['mn','nav'])$(i).onclick=e=>{const b=e.target.closest('[data-t]');if(b)vai(b.dataset.t)};
$('nome').onclick=telaNome;$('alv').onclick=vaiMeta;$('alv').onpointerdown=e=>e.stopPropagation();$('fol').addEventListener('click',e=>{const a=e.target.closest('#idi');if(a){save();try{localStorage.setItem('batata-idioma',a.dataset.i)}catch{}}});$('nar').onclick=()=>{S.nt++;const m={3:'Oi?',7:'Eu estou trabalhando.',12:'Você tem uma batata inteira para tocar.',16:'Vou chamar o sindicato.'}[S.nt];if(m){fila.length=0;diz('Narrador',m);falou=0}};$('stage').addEventListener('pointerdown',()=>{if(aba&&cel())abre('')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&aba)abre('')});

