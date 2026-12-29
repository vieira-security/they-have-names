/* ---------- TELA DA ÁRVORE ---------- */
let noSel='',longe=0;const icoNo=i=>`<i class="av1" style="--c:${i%10};--l:${Math.floor(i/10)}"></i>`;
/* esvazia ao fechar: são mais de cem peças, e o celular não precisa carregar isso durante o jogo */
function fechaArvore(){const e=$('asc');e.className='';e.innerHTML=''}
function arvore(foco){const e=$('asc'),m0=$('mapa'),sx=m0?.scrollLeft,sy=m0?.scrollTop,U=66,B=52,C=6,L=(C*2+1)*U,z=longe?Math.min(1,Math.min(innerWidth-8,900)/L,(innerHeight-250)/L):1,px=v=>(v+C)*U+U/2,lv=livre();
  const est=x=>S.tree[x[0]]?'fe':aberto(x)?lv>=x[3]?'ok':'qs':'tr0';
  const fio=NOS.flatMap(x=>(x[7].length?x[7]:['']).map(k=>{const p=NO[k]||[,,,,,0,0],a=!k||S.tree[k],b=S.tree[x[0]];return `<path class="${a&&b?'l2':a?'l1':''}" d="M${px(p[5])} ${px(p[6])}L${px(x[5])} ${px(x[6])}"/>`})).sort((a,b)=>a.length-b.length).join('');
  const x=NO[noSel],s1=x&&est(x);
  e.className='on';e.innerHTML=`<header><h2>Árvore das Sementes</h2><b>Sementes livres: ${lv}</b><button class="b" data-k="ozoo">${longe?'Ver de perto':'Ver tudo'}</button></header>
  <div id="mapa"><div style="width:${L*z}px;height:${L*z}px"><div id="chao" style="width:${L}px;height:${L}px;transform:scale(${z})"><svg width="${L}" height="${L}">${fio}</svg><i class="raiz" style="left:${px(0)}px;top:${px(0)}px">${MI24.muda}</i>${NOS.map(n=>`<button class="nd ${est(n)} ${n[0]===noSel?'on':''}" data-k="n${n[0]}" style="left:${px(n[5])}px;top:${px(n[6])}px" aria-label="${n[1]}">${icoNo(n[4])}${S.tree[n[0]]?'':`<em>${n[3]}</em>`}</button>`).join('')}</div></div></div>
  <footer>${x?`<div class="fi">${icoNo(x[4])}<div><h3>${x[1]}</h3><p>${x[2]}</p></div></div>${s1==='fe'?'<p class="ce">Seu para sempre.</p>':s1==='tr0'?`<p class="ce">Pegue antes: ${x[7].map(k=>NO[k][1]).join(' ou ')}.</p>`:S.asc?`<button class="b y" data-k="t${x[0]}" ${s1==='ok'?'':'disabled'}>${s1==='ok'?`Pegar por ${x[3]} sementes`:`Custa ${x[3]} sementes`}</button>`:`<p class="ce">Custa ${x[3]} sementes. Os poderes são escolhidos quando você replanta.</p>`}`:`<p class="ce">${S.asc?'Escolha seus poderes para a próxima vida. Eles ficam para sempre. Semente que sobrar se perde.':'Olhe à vontade e planeje. Os poderes são escolhidos quando você replanta.'}</p>`}
  <button class="b ${S.asc&&s1!=='ok'?'y':''}" data-k="${S.asc?'onas':'ofch'}">${S.asc?'Nascer de novo':'Voltar para a fazenda'}</button></footer>`;
  const m=$('mapa');if(m0&&!foco){m.scrollLeft=sx;m.scrollTop=sy}else{m.scrollLeft=(L*z-m.clientWidth)/2;m.scrollTop=(L*z-m.clientHeight)/2}}
{/* no computador, dá para arrastar o mapa com o mouse */let a=null,mexeu=0;const e=$('asc');
e.addEventListener('pointerdown',v=>{const m=v.target.closest('#mapa');mexeu=0;a=m&&v.pointerType==='mouse'?[m,v.clientX,v.clientY,m.scrollLeft,m.scrollTop]:null});
addEventListener('pointermove',v=>{if(!a)return;const x=v.clientX-a[1],y=v.clientY-a[2];if(Math.abs(x)+Math.abs(y)>5)mexeu=1;a[0].scrollLeft=a[3]-x;a[0].scrollTop=a[4]-y});addEventListener('pointerup',()=>a=null);
e.onclick=v=>{const b=v.target.closest('[data-k]');if(b&&!mexeu)act(b.dataset.k)}}

