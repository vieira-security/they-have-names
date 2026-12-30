/* ---------- REMENDO ---------- */
/* troca só o que mudou dentro de um painel. Refazer tudo a cada compra fazia as imagens piscarem e a tela parecer tremer.
   Peças com data-k são reconhecidas pelo nome, então podem mudar de lugar sem serem refeitas.
   Elemento que chega vazio é preenchido por draw(), e fica como está; estilo posto por draw() também */
function remenda(e,h){const t=document.createElement('template');t.innerHTML=h;encaixa(e,t.content)}
function encaixa(a,b){
  const chave=x=>x.nodeType===1&&x.dataset.k||'',nomes=new Map;for(const x of a.childNodes){const k=chave(x);if(k&&!nomes.has(k))nomes.set(k,x)}
  let v=a.firstChild;
  for(const n of[...b.childNodes]){const k=chave(n);let o=k?nomes.get(k):v;if(k)nomes.delete(k);else while(o&&chave(o))o=o.nextSibling;
    if(!o||o.nodeType!==n.nodeType||o.nodeName!==n.nodeName||o.id!==n.id){a.insertBefore(n,v);continue}
    if(o===v)v=v.nextSibling;else a.insertBefore(o,v);
    if(n.nodeType!==1){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;continue}
    for(const x of n.attributes)if(o.getAttribute(x.name)!==x.value)o.setAttribute(x.name,x.value);
    for(const x of[...o.attributes])if(x.name!=='style'&&!n.hasAttribute(x.name))o.removeAttribute(x.name);
    if(n.firstChild)encaixa(o,n)}
  while(v){const x=v.nextSibling;v.remove();v=x}}
