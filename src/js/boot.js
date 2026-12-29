{
const $=i=>document.getElementById(i),R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pick=a=>a[R()*a.length|0];
const U=['',' mil',' mi',' bi',' tri',' qua',' qui',' sex',' set',' oct',' non',' dec',' und',' duo'];
const f=n=>{n+=1e-6;if(n<1000)return n<10&&n%1>.05?n.toFixed(1).replace('.',','):''+Math.floor(n);let i=Math.min(U.length-1,Math.floor(Math.log10(n)/3)),v=n/1000**i;return(v<100?(Math.floor(v*10)/10).toString().replace('.',','):Math.floor(v))+U[i]};

