/* ---------- FÔLEGO: o desenho se ajusta ao aparelho ---------- */
/* desenhar nunca pode tomar o tempo dos toques. Se os quadros começam a atrasar, o jogo desenha menos vezes, e volta sozinho quando sobra folga.
   0 normal, 1 a 4 cada vez mais leve. Do 2 em diante os desenhos também usam metade da resolução */
let eco=0,ecoT=0,ecoM=16.7,ecoA=0,ecoL=0,ecoE=2e4,ecoZ=0;
const LEVE=[1,1.7,3,6,24],PAL_P=[1/32,1/24,1/16,1/11,1/5],PAL_A=[0,1/32,1/24,1/16,1/10];
function folego(ms){const q=ms-ecoL;ecoL=ms;if(document.hidden||q>1500||q<=0){ecoT=ms+1500;return}
  ecoM+=(q-ecoM)*(1-Math.exp(-q/350));if(ms<ecoT)return;
  if(ecoM>25){if(ms<ecoZ)return;if(eco<4&&(eco<3||ecoM>45)){if(!eco)ecoA=ecoM;mudaEco(eco+1,ms);ecoE=Math.min(3e5,ecoE*1.5)}
    else if(ecoA<40&&ecoM>ecoA*.85){/* nem no mais leve melhorou: o atraso não é nosso (tela de 30 quadros, economia de bateria). Não vale perder o desenho por isso */mudaEco(1,ms);ecoZ=ms+3e5}}
  else if(ecoM<19.5&&eco&&ms>ecoT+ecoE)mudaEco(eco-1,ms)}
function mudaEco(n,ms){const m=eco>1!==n>1;eco=n;ecoT=ms+2500;if(m)med()}
/* ERROS: ficam guardados só neste aparelho, para a pessoa poder mandar o diagnóstico */
const ERR=[];function falha(e,onde=''){const t=(onde+' '+(e?.stack||e?.message||e)).slice(0,400);const v=ERR.find(x=>x[0]===t);if(v)v[1]++;else if(ERR.length<6)ERR.push([t,1])}
addEventListener('error',e=>{if(e.error||e.message)falha(e.error||e.message)});addEventListener('unhandledrejection',e=>falha(e.reason));
const diagnostico=()=>JSON.stringify({versao:NOVI[0][1],tela:innerWidth+'x'+innerHeight+' @'+devicePixelRatio,quadro:+ecoM.toFixed(1),leve:eco,era:S.era+1,colhido:S.run,batatas:S.b,porSegundo:pps(),g:S.g,sobre:(()=>{const r=$('pot').getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e?.id||e?.className||e?.tagName||''})(),janela:$('dlg').open,vida:S.res,aparelho:navigator.userAgent,erros:ERR});
