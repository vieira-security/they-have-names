/* ---------- RARAS E PRAGAS ---------- */
function rara(){const k=carnaval()&&S.rv.era&&R()<.3?'fol':pick(['our','our','cel','doce']),nm={our:'Batata dourada',cel:'Batata famosa',doce:'Batata-doce infiltrada',fol:'Batata foliã'}[k],id=S.res,b=document.createElement('button');b.className='tr';b.style.top=22+R()*34+'%';b.setAttribute('aria-label',nm);b.innerHTML=EV[k];$('voo').append(b);toca('rara');
  if(calm)b.style.left='40%';const t=setTimeout(()=>b.remove(),(10+efs().rt)*1000);b.style.setProperty('--tr',10+efs().rt+'s');
  b.onpointerdown=b.onclick=()=>{if(!b.isConnected)return;b.remove();clearTimeout(t);if(id!==S.res)return;S.raras++;toca('ach');const p=Math.max(pps(),1);
    if(k==='our'){const nf=S.des==='dedo',dois=!nf&&tem('s11')&&R()<.2,fb=!nf&&(dois||R()<.35+efs().fc);
      if(fb)febre=10+efs().ro*.2+efs().fd;if(!fb||dois)ouro=(tem('s2')?60:30)+efs().ro;
      if(dois)diz('Dourada dupla','Febre do toque e produção maior ao mesmo tempo. Corra!');else if(fb)diz('Febre do toque',`Cada toque vale ${FEB} vezes mais por ${Math.round(febre)} segundos!`);else diz('Batata dourada',`Produção x${ORO} por ${ouro} segundos!`)}
    if(k==='cel'){const m=Math.max(50,p*60)*efs().rx*(1+.1*nsu('i3'));add(m);diz('Batata famosa','Ela fez um publi seu. Rendeu '+f(m)+' batatas.')}
    if(k==='doce'){const n=Math.max(80,p*75)*efs().rx*(1+.1*nsu('i3'));add(n);diz('Infiltrada descoberta','Ela confessou e entregou '+f(n)+' batatas.')}
    if(k==='fol')pegaFolia(p);
    falou=0;if(tem('s4')&&R()<.3)setTimeout(rara,1500)}}
function novaPraga(){const k=pick(S.era>=2?['bes','bes','fun','chef']:['bes','fun']),me=u('espanta'),n=k==='chef'?1:Math.ceil((k==='bes'?6:4)/(me?2:1));let vida=k==='chef'?(me?3:6):1;
  const P0=praga={k,n,s:(me?18:12)+efs().pt,t:{bes:'Invasão de besouros!',fun:'Fungo na lavoura!',chef:'Chef francês!'}[k]};
  if(k==='chef')diz('Chef francês','Ele está levando sua receita e suas batatas. Toque nele!');else diz(P0.t.slice(0,-1),'Estão comendo a produção. Toque em cada um para espantar.');falou=0;toca('aviso');
  for(let i=0;i<n;i++){const b=document.createElement('button');b.className='ev'+(n>1?' s':'');b.style.left=12+((i+.5)/n*76)+(R()*8-4)+'%';b.style.top=(i%2?78:50)+R()*10+'%';b.innerHTML=EV[k]+(vida>1?`<em>x${vida}</em>`:'');b.setAttribute('aria-label',P0.t);$('evs').append(b);
    b.onpointerdown=e=>{e.preventDefault();bate(b)};b.onclick=e=>{if(e.detail===0)bate(b)}}
  function bate(b){if(praga!==P0||!b.isConnected)return;toca('bate');if(--vida>0&&k==='chef'){b.lastChild.textContent='x'+vida;return}b.remove();if(--P0.n>0)return;praga=null;S.prg++;if(k==='chef')S.chefs++;const g=Math.max(20,ren()*20*(tem('s3')?3:1)*(bon(4)?3:1)*efs().pg);add(g);diz(k==='chef'?'Adieu, chef':'Praga espantada','Prêmio: '+f(g)+' batatas.');toca('ach')}}
function pragaRelogio(d){if(!praga)return;praga.s-=d;if(praga.s<=0){const n=S.b*.05;S.b-=n;diz(praga.k==='chef'?'O chef fugiu':'A praga comeu bem','Você perdeu '+f(n)+' batatas.');praga=null;$('evs').innerHTML='';toca('nao')}}

