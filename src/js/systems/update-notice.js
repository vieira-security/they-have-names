/* ---------- AVISO DE VERSÃO NOVA ---------- */
/* só no site: quem deixa a aba aberta não recebe a atualização. O jogo olha um arquivinho do próprio endereço e avisa; recarregar é decisão da pessoa */
const nVer=v=>String(v).split('.').reduce((a,x)=>a*1e3+(+x||0),0);let olhou=0,avisou='';
async function temVersao(){
  if(!naWeb||document.hidden||Date.now()-olhou<3e5)return;olhou=Date.now();
  try{const r=await fetch(RAIZ+'versao.json?t='+olhou,{cache:'no-store'});if(!r.ok)return;const v=(await r.json()).v;if(nVer(v)>nVer(NOVI[0][1])&&avisou!==v){avisou=v;avisaVersao()}}catch{}}
function avisaVersao(){$('atu')?.remove();const e=document.createElement('div');e.id='atu';e.setAttribute('role','status');
  e.innerHTML='<button data-a="1">Tem versão nova. <b>Atualizar</b></button><button data-a="0" aria-label="Agora não">×</button>';document.body.append(e);
  e.onclick=async v=>{const b=v.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='0'){e.remove();return}
    save();/* busca a página de novo antes, senão o navegador pode reabrir a cópia antiga dele */try{await fetch(location.pathname,{cache:'reload'})}catch{}location.reload()}}
