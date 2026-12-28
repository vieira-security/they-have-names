/* ---------- CENA DE TROCA DE ERA ---------- */
let emCena=0;
function cenaEra(e){if(!started||calm){cena();return}emCena=1;const c=$('cen');c.innerHTML=`<i></i><i></i><div>${img(grande(e,2,0))}<h2>Era ${e+1}</h2><b>${ERAS[e].n}</b><p>${esc(ERAS[e].s)}</p></div>`;c.className='on';
  setTimeout(cena,420);setTimeout(()=>c.className='on sai',2900);setTimeout(()=>{c.className='';c.innerHTML='';emCena=0},3350)}
