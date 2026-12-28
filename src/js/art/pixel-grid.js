/* ---------- ARTE EM PIXEL: tudo é desenhado aqui, em grade, sem arquivo de imagem ---------- */
const by=()=>.5; /* cores chapadas, sem pontilhado */
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const ha=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const PO=['#ffe3a1','#f3bd68','#d49447','#a9682e','#7a4521'],OU=['#fffbd0','#ffe05a','#f5ae22','#c0760f','#80480d'],DO=['#ffc1d6','#ee84ad','#bd5085','#863261','#5b1d45'],CO=['#d3b0ff','#9468ee','#6039bf','#3a2287','#201152'],
MA=['#f2c078','#c98848','#99602f','#6b3f20'],FE=['#ffffff','#cfdae2','#93a4b2','#5f6f7e','#3e4a57'],VM=['#ff8a66','#e8432f','#a92430','#6f1630'],VD=['#c4ec6a','#79bf3f','#438c3a','#285c37'],PE=['#ffdcb0','#f0b380','#c47f55','#8c5238'],AM=['#fff3a0','#ffd23e','#e39a1c'],CR=['#fffaf0','#f3e3c3','#cfb48c'],AZ=['#a9dcff','#4f9be0','#2c62ac','#1d3d78'],K='#371a12';
