/* ---------- MISSÕES ---------- */
const hoje=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function missoes(){const h=hoje();if(S.mi?.d===h)return;let s=[...h].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const p=MIS.filter(m=>m[3]<=Math.max(S.era,S.res?3:0)),k=[];while(k.length<3){s=Math.abs(s*1103515245+12345|0);k.push(p.splice(s%p.length,1)[0][0])}S.mi={d:h,k,b:Object.fromEntries(k.map(x=>[x,S[x]])),f:{}}}
function vemissoes(){missoes();if(S.ud!==hoje()){S.ud=hoje();S.nd++}for(const k of S.mi.k){const m=MIS.find(x=>x[0]===k);if(!S.mi.f[k]&&S[k]-S.mi.b[k]>=m[2]){S.mi.f[k]=1;const n=Math.max(200,ren()*180);add(n);diz('Missão feita',m[1]+'. Prêmio: '+f(n)+' batatas.');toca('ach');if(S.mi.k.every(x=>S.mi.f[x])){S.md++;S.sem+=3+2*tem('e5');diz('Dia completo',`Você ganhou ${3+2*tem('e5')} Sementes Ancestrais.`)}if(aba==='fol')folha()}}}

