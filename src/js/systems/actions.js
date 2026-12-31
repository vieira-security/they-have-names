/* ---------- AÇÕES ---------- */
function act(k){
  const o=k[0],r=k.slice(1),i=+k[1];let ok=1,sm='ok',novoT=0;
  if(k==='x'){abre('');return}
  if(k==='rep'){telaReplantar();return}if(k==='oarv'){noSel='';longe=0;arvore(1);return}if(k==='ozoo'){longe=!longe;arvore(1);return}if(k==='ofch'){fechaArvore();return}if(k==='onas'){if(NOS.some(x=>!S.tree[x[0]]&&aberto(x)&&livre()>=x[3])||supAb()&&SUP.some(x=>livre()>=cusSu(x)))janela('<h2>Nascer já?</h2><p>Você ainda tem sementes para pegar mais poderes. Se nascer agora, elas se perdem.</p>',[['Nascer mesmo assim',nasce],['Escolher mais',null,'y']]);else nasce();return}if(o==='n'&&(NO[r]||SU[r])){noSel=r;arvore();toca('ok');return}if(k==='onom'){telaNome();return}if(k==='ocar'){telaCartao();return}if(k==='ocop'){telaCopiar();return}if(k==='ores'){telaRestaurar();return}if(k==='odes'){S.des='';diz('Desafio cancelado','A regra acabou. As batatas fingiram que não viram.');build();save();return}if(k==='ozer'){telaApagar();return}
  if(k==='erec'){abreMala();return}if(k==='oins'){instala();return}if(k==='odia'){const c=diagnostico();copia(c,()=>diz('Diagnóstico copiado','Cole na mensagem e mande.'),()=>janela('<h2>Diagnóstico</h2><p>Copie o texto abaixo.</p><textarea readonly>'+esc(c)+'</textarea>',[['Fechar',null]]));return}if(k==='onov'){telaNovidades();return}if(k==='ofes'){S.ce=S.ce?0:1;folha();save();return}
  if(k==='osav'){vai('sav');return}if(k==='osnd'){S.snd=S.snd?0:1;icoSom();folha();save();return}
  if(k==='neg'){const c=negCusto();if(S.b<c)ok=0;else{S.b-=c;feliz(45);if(S.gre&&S.hap>=40)fimGreve()}}
  else if(k==='d'){const d=DIR[S.d],c=dirC();if(S.b<c)ok=0;else{S.b-=c;S.d++;feliz(15);manchete('Batatas conquistam: '+d[0].toLowerCase()+'. Festa vai até o amanhecer.')}}
  else if(o==='e'){if(!parte(i))ok=0;else sm='melhora'}
  else if(o==='q')qtd=+r;else if(o==='L')lj=+r;else if(o==='s'){const x=UPS.find(x=>x[0]===r);if(!cel()&&(sel===r||matchMedia('(hover:hover)').matches)&&vis(x)&&S.b>=x[3]){act('u'+r);return}sel=r}else if(o==='p'){if(!temTipo(i))ok=0;else if(S.tp!==i){S.tp=i;S.tb=started?180:0}}
  else if(o==='g'){const i=+r,n=qn(i),c=cost(i,n);if(S.b<c||teto(i)<1)ok=0;else{const m=mil(S.g[i]);if(cont[i]<0)cont[i]=Math.min(LOTA,S.g[i]);novoT=!S.g[i];S.b-=c;/* lote cheio: quem chega cai no lugar de um que já estava */if(S.g[i]>=LOTA)nasc[i][S.g[i]%LOTA]=performance.now()/1000;S.g[i]+=n;S.cp+=n;sm='compra';if(mil(S.g[i])>m){diz(GEN[i][0]+' em dobro',`Você tem ${S.g[i]}. Cada unidade rende o dobro.`);sm='ach'}}}
  else if(o==='B'){let c=0;for(const x of UPS.filter(x=>!S.u[x[0]]&&vis(x)).sort((a,b)=>a[3]-b[3])){if(S.b<x[3])break;S.b-=x[3];S.u[x[0]]=1;S.up++;S.uv++;c++}if(c){sm='melhora';diz('Compras feitas',c>1?c+' melhorias de uma vez.':'Uma melhoria nova.')}else ok=0}
  else if(o==='u'){const x=UPS.find(x=>x[0]===r);if(!x||S.u[r]||!vis(x)||S.b<x[3])ok=0;else{S.b-=x[3];S.u[r]=1;S.up++;S.uv++;sm='melhora';diz(x[1],x[7]||x[2])}}
  else if((o==='t'||o==='T')&&SU[r]){const x=SU[r],q=o==='T'?Core.supremeLevels(x[3],nsu(r),livre()):{levels:1,cost:cusSu(x)};if(!S.asc||!supAb()||!q.levels||livre()<q.cost)ok=0;else{S.gas+=q.cost;S.sup[r]=nsu(r)+q.levels;sm='era'}if(ok){toca(sm);arvore();save()}return}
  else if(o==='t'){const x=NO[r];if(!S.asc||!x||S.tree[r]||!aberto(x)||livre()<x[3])ok=0;else{S.gas+=x[3];S.tree[r]=1;sm='era'}if(ok){toca(sm);arvore();save()}return}
  toca(ok?sm:'nao');if(!ok)return;build();save();
  if(o==='g'){const b=document.querySelector(`#loja [data-k="${k}"]`);if(b){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
  /* a lavoura só rola sozinha quando chega um tipo novo; antes ela corria a cada compra */
  if(o==='g'&&novoT){const l=document.querySelector(`.lt[data-l="${r}"]`),n=$('vit');if(l&&(l.offsetTop<n.scrollTop||l.offsetTop+100>n.scrollTop+n.clientHeight))n.scrollTo({top:l.offsetTop,behavior:calm?'auto':'smooth'})}}
function limpa(){susto=perto=chega=0;combo=quente=frio=0;chamaG=0;cont.fill(-1);nasc.forEach(a=>a.length=0);mostra=-1;ouro=febre=0;praga=null;$('evs').innerHTML=$('voo').innerHTML='';proxR=45;proxP=80;proxD=70;fechaDec(1);$('vit').dataset.k=''}
function comeca(){if(tem('r1')){S.g[0]=S.g[1]=10}if(tem('r5'))S.g[2]=5;if(tem('r6'))S.g[3]=5;S.b=tem('r7')*3e5+tem('r2')*5e3;if(tem('r3'))S.u={luva:1,dedo:1,primo:1};if(tem('r8'))GEN.forEach((g,i)=>S.u['g'+i+'a']=1)}
function replantar(ds=''){const n=sementes();if(n+livre()<2)return;const o=S;S=novo();for(const k of FICA)S[k]=o[k];S.sem+=n;S.res++;S.des=ds;S.asc=1;limpa();cena();abre('');build();toca('era');save();arvore();prepara()}
/* a vida nova só começa quando a pessoa sai da tela da árvore */
function nasce(){if(!S.asc)return;S.asc=0;S.sem=S.gas;comeca();lt=Date.now();fechaArvore();cena();build();toca('era');diz('Replantado',LEMB[(S.res-1)%LEMB.length]);if(S.des){const d=DES.find(d=>d[0]===S.des);diz(d[1],d[2]+' Chegue à Era 6 para vencer.')}save()}

