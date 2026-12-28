/* ---------- SOM E MÚSICA ---------- */
let AC,GM;
function liga(){if(!started)return;try{AC??=new AudioContext;if(!GM){GM=AC.createGain();GM.gain.value=0;GM.connect(AC.destination)}if(AC.state==='suspended')AC.resume();musica()}catch{}}
addEventListener('pointerup',liga);addEventListener('keydown',liga);
/* o jogo não tem efeitos, só a música. As chamadas a toca() ficaram nos lugares certos, caso um dia voltem */
function toca(){}
/* uma faixa só, bem baixa, em loop: Apple Cider, de Zane Little Music (CC0). Só baixa depois do primeiro toque e com a música ligada */
const VOL=.25;let faixa=null,baixando=0,tocando=0;
async function buscaMusica(){if(faixa||baixando)return;baixando=1;try{const q=await fetch(RAIZ+'musica.mp3');if(!q.ok)throw 0;const b=await q.arrayBuffer();
  /* decodificar a 24 kHz gasta metade da memória, e a faixa já vem sem agudos */
  let a;try{a=await new OfflineAudioContext(2,1,24000).decodeAudioData(b.slice(0))}catch{a=await AC.decodeAudioData(b)}
  faixa=AC.createBufferSource();faixa.buffer=a;faixa.loop=true;faixa.connect(GM);faixa.start();musica()}catch{faixa=null;setTimeout(()=>baixando=0,20000)}}
function musica(){if(!AC||!started)return;const on=S.snd&&S.mus?1:0;if(on&&!faixa)buscaMusica();if(!faixa||on===tocando)return;tocando=on;const g=GM.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(on?VOL:0,t+(on?5:.6))}
document.addEventListener('visibilitychange',()=>{if(AC)(document.hidden?AC.suspend():AC.resume()).catch(()=>{})});

