/* ---------- CARTÃO PARA POSTAR ---------- */
const LINK='https://vieira-security.github.io/they-have-names/';
const FRASE=['Tenho uma batata. Por enquanto, uma.','Os vizinhos estão preocupados com as minhas batatas.','Abri uma fábrica de batata e ouvi risadas lá dentro.','A batata se mexeu sozinha. Eu vi.','Minhas batatas fundaram um sindicato.','Sou conselheiro de um presidente que é uma batata.','Plantei batata em Marte. Deu certo demais.','O universo é uma batata. Eu conferi.'];
/* texto com contorno, quebrado em linhas que cabem em max; devolve o y da próxima linha */
function escreve(x,t,px0,py0,tam,cor,max,lin=1.02){x.font=`400 ${tam}px "Jersey 20",sans-serif`;x.lineJoin='round';x.lineWidth=tam*.2;x.strokeStyle='#2a140d';x.fillStyle=cor;const quebra=m=>{const L=[];let l='';for(const w of t.split(' ')){const n=l?l+' '+w:w;if(l&&x.measureText(n).width>m){L.push(l);l=w}else l=n}L.push(l);return L};let L=quebra(max);/* equilibra as linhas */for(let m=max-20;m>max*.45;m-=20){const q=quebra(m);if(q.length>L.length||q.some(z=>x.measureText(z).width>max))break;L=q}for(const q of L){x.strokeText(q,px0,py0);x.fillText(q,px0,py0);py0+=tam*lin}return py0}
function quadroCena(e,W0,H0,Z,chao,bx,by0,z,tp=S.tp){const c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(pinta(e,Math.ceil(W0/Z),Math.ceil(H0/Z),Math.round(chao/Z)),0,0,Math.ceil(W0/Z)*Z,Math.ceil(H0/Z)*Z);
  const B=grande(e,2,0,tp);x.globalAlpha=.3;x.drawImage(SOM,bx-32*z,by0-5*z,64*z,9*z);x.globalAlpha=1;x.drawImage(B,bx-40*z,by0-71*z,80*z,78*z);return[c,x]}
const melhorConq=()=>ACH.filter(a=>S.a[a[0]]).sort((a,b)=>b[4]-a[4])[0];
async function cartao(){try{await document.fonts.load('400 60px "Jersey 20"')}catch{}
  const e=S.era,[c,x]=quadroCena(e,1080,1080,8,640,540,740,7);x.textAlign='center';x.textBaseline='alphabetic';
  escreve(x,FRASE[e],540,92,74,'#fff3dc',980);
  x.fillStyle='#24130c';x.beginPath();x.roundRect(40,784,1000,256,44);x.fill();
  const m=melhorConq(),n=Object.keys(S.a).length,cx=[206,540,874],D3=[['Batatas colhidas',f(S.all)],['Era',(e+1)+' de 8'],['Conquistas',n+' de '+ACH.length]];
  D3.forEach(([a,b],i)=>{x.font='400 62px "Jersey 20",sans-serif';x.fillStyle='#f0b93f';x.fillText(b,cx[i],866);x.font='400 34px "Jersey 20",sans-serif';x.fillStyle='#e3c8a6';x.fillText(a,cx[i],904)});
  x.font='400 38px "Jersey 20",sans-serif';x.fillStyle='#fff3dc';x.fillText(m?`Conquista ${RAR1[m[4]]||'comum'}: ${m[1]}`:S.nome,540,962);
  x.font='400 32px "Jersey 20",sans-serif';x.fillStyle='#e3c8a6';x.fillText('They Have Names, '+S.nome+(S.res?`, vida ${S.res+1}`:''),540,1010,940);
  return c}
function copia(t,ok,no){if(casca){casca.copia(t);ok();return}try{navigator.clipboard.writeText(t).then(ok,no)}catch{no()}}
async function telaCartao(){const c=await cartao(),bl=await new Promise(o=>c.toBlob(o,'image/png')),arq=new File([bl],'they-have-names.png',{type:'image/png'}),t=FRASE[S.era]+'\n\nThey Have Names, de graça no navegador:\n'+LINK;
  janela(`<img id="ct" alt="Cartão com seu resultado" src="${c.toDataURL('image/png')}"><p id="cb2" class="ce"></p><button class="b y" id="lc" hidden>Compartilhar</button><a class="b" id="ls" download="they-have-names.png" href="${c.toDataURL('image/png')}">Salvar imagem</a><a class="b" id="lx" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(t)}">Abrir o X com o texto pronto</a>`,[['Fechar',null],['Copiar texto',()=>{const no=()=>set('cb2','Não deu para copiar daqui. Use o botão do X.');copia(t,()=>set('cb2','Texto copiado. Agora é só colar.'),no);return false}]]);
  let pode=false;try{pode=!!navigator.canShare?.({files:[arq]})}catch{}
  if(casca){$('lc').hidden=false;$('ls').remove();$('lx').remove();$('lc').onclick=()=>casca.compartilha(c.toDataURL('image/png').split(',')[1],t)}else if(pode){$('lc').hidden=false;$('lc').onclick=()=>navigator.share({files:[arq],text:t}).catch(e=>{if(e.name!=='AbortError')set('cb2','Não deu para compartilhar daqui. Salve a imagem e anexe no post.')})}else $('ls').classList.add('y')}
