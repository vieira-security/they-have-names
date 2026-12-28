/* ---------- NARRADOR E NOTÍCIAS ---------- */
let fila=[],falou=0,ocio=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function diz(a,b){if(!started)return;if(fila.length>3)fila.shift();fila.push([a,b])}
function fala(a,b){$('nar').innerHTML=MI24.narr+`<p id="fala">${a?`<b>${esc(a)}.</b> `:''}${esc(b)}</p>`}
function narra(d){falou-=d;ocio-=d;if(falou>0)return;const x=fila.shift();if(x){fala(x[0],x[1]);falou=Math.min(5,2.2+x[1].length*.035);ocio=9;return}
  const t=dica();if(t){if($('fala')?.dataset.t!==t){fala('',t);$('fala').dataset.t=t}return}if(ocio<=0){fala('',pick(NARR[S.era]));ocio=15}}
let mq=[],man=null;const manchete=t=>{mq.unshift(t);if(mq.length>3)mq.pop()};
function roda(){const e=$('tick');e.textContent=mq.shift()||pick(R()<.75?NEWS[S.era]:NEWS[R()*(S.era+1)|0]);const W=$('news').clientWidth;if(!W){mq=[];setTimeout(roda,400);return}const w=e.offsetWidth;if(calm){e.style.left='100px';setTimeout(roda,9000);return}
  man=e.animate([{transform:`translateX(${W}px)`},{transform:`translateX(${-w}px)`}],{duration:(W+w)/85*1000});man.onfinish=roda}

