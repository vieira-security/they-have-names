/* ---------- TIPOS DE BATATA E DESAFIOS ---------- */
const TIPOS=[{n:'Inglesa',b:'Cada toque rende 25% a mais.',c:['#ffe3a1','#f3bd68','#d49447','#a9682e'],h:'#fff4cf'},
{n:'Doce',b:'Felicidade 10 pontos mais alta.',c:['#e3b3ab','#c07f82','#965767','#6a394b'],h:'#ffffff'},
{n:'Roxa',b:'Produção 20% maior.',c:['#c9b2cd','#917099','#684c78','#45325a'],h:'#e9dcea'},
{n:'Bolinha',b:'Geradores custam 10% menos.',c:['#fff1cd','#efd6a0','#cfae78','#977349'],h:'#ffffff'},
{n:'Rústica',b:'Espantar pragas paga o triplo.',c:['#cfa97b','#a67d53','#7e5a3a','#573b26'],h:'#e8cda6'},
{n:'Dourada',b:'Batatas raras vêm 50% mais rápido.',c:['#fff3a6','#ffd84a','#eda828','#b5720f'],h:'#ffffff'}];
const DES=[['dedo','Sem dedo','Depois do primeiro gerador, tocar não rende nada.',2],['mini','Minimalista','No máximo 25 de cada gerador.',3],['praga','Terra amaldiçoada','As pragas não param de chegar.',4],['greve','Greve permanente','A produção fica pela metade a vida toda.',5]];
const temTipo=(i,o=S)=>i===0||i===1||DES.some(d=>d[3]===i&&o.dv[d[0]]);
