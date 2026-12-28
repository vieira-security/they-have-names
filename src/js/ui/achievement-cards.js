/* ---------- CARTÕES DE CONQUISTA ---------- */
function aviso(a){const q=$('avs'),b=document.createElement('button');b.className='av r'+a[4];b.innerHTML=icoA(a)+`<span><small>${RAR1[a[4]]?'Conquista '+RAR1[a[4]]:'Conquista nova'}</small><b>${esc(a[1])}</b><small>${esc(a[2])}</small></span><i>×</i>`;q.append(b);while(q.children.length>(cel()?2:4))q.firstChild.remove();
  const sai=()=>{b.classList.add('some');setTimeout(()=>b.remove(),260)};b.onclick=sai;setTimeout(sai,(a[4]>1?9000:cel()?4000:6500))}
