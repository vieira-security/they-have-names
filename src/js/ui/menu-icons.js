/* ---------- ÍCONES DO MENU ---------- */
const M24={gear:A=>{for(let i=0;i<8;i++){const a=i*.7854;A.e(12+8.6*Math.cos(a),12+8.6*Math.sin(a),2.4,2.4,FE[2])}A.e(12,12,8,8,FE[2]);A.e(11.5,11.5,6.6,6.6,FE[1]);A.e(12,12,3.4,3.4,'#3a2114')},
disk:A=>{A.r(3,3,18,18,AZ[1]);A.r(3,3,18,1,AZ[0]);A.r(3,20,18,1,AZ[3]);A.r(7,3,10,7,FE[1]);A.r(13,4,3,5,AZ[3]);A.r(6,13,12,8,'#fff');A.r(8,15,8,1,FE[2]);A.r(8,18,8,1,FE[2])},
trof:A=>{A.r(2,4,20,3,AM[2]);A.r(2,4,3,7,AM[2]);A.r(19,4,3,7,AM[2]);A.r(4,10,16,2,AM[2]);A.p([[5,2],[19,2],[18,11],[14,15],[10,15],[6,11]],AM[1]);A.p([[6,2],[10,2],[10,13],[7,10]],AM[0]);A.r(10,15,4,4,AM[2]);A.r(6,19,12,3,MA[2]);A.r(6,19,12,1,MA[1])},
muda:A=>{A.r(11,8,2,9,VD[2]);A.p([[11,9],[3,8],[2,3],[8,3]],VD[1]);A.p([[13,8],[21,7],[22,1],[15,2]],VD[0]);A.e(12,19,8,4,MA[2]);A.r(6,17,10,1,MA[1])},
loja:A=>{A.s(12,13,9.5,8,PO,.05);A.d(8,12,PO[4]);A.d(9,13,PO[4]);A.d(15,9,PO[4]);A.d(14,17,PO[4])},
graf:A=>{A.r(3,12,5,10,VM[1]);A.r(3,12,2,10,VM[0]);A.r(10,7,5,15,AM[1]);A.r(10,7,2,15,AM[0]);A.r(17,2,5,20,VD[1]);A.r(17,2,2,20,VD[0])},
cad:A=>{A.r(7,3,10,3,FE[2]);A.r(6,5,3,8,FE[2]);A.r(15,5,3,8,FE[2]);A.r(4,11,16,11,AM[1]);A.r(4,11,16,2,AM[0]);A.r(4,20,16,2,AM[2]);A.r(11,14,2,5,K)},
narr:A=>{A.r(5,17,14,6,'#4b4b78');A.r(11,17,2,6,'#fff');A.s(12,12,7,7,PO,.04);A.r(5,2,14,3,'#4b4b78');A.r(8,0,8,4,'#4b4b78');A.r(7,10,3,3,'#fff');A.r(14,10,3,3,'#fff');A.r(8,11,2,2,K);A.r(14,11,2,2,K);A.r(8,15,8,2,'#8b8398');A.r(17,18,5,3,FE[3]);A.r(20,16,3,3,FE[1])},
sind:A=>{A.s(11,15,8.5,7.4,PO,.05);A.r(2,8,18,2,VM[2]);A.p([[4,8],[6,3],[15,3],[18,8]],VM[1]);A.r(7,3,3,5,VM[0]);olhinhos(A,6,12,6);A.l(5,11,9,12,K);A.l(16,11,13,12,K);A.r(8,19,6,1,K);A.r(19,9,4,5,PO[1]);A.r(19,9,4,1,PO[0]);A.r(20,14,2,5,PO[2])},
pres:A=>{A.s(12,15,9,7.6,PO,.05);A.r(3,8,18,2,'#2d2740');A.r(6,1,12,7,'#2d2740');A.r(6,1,2,7,'#5a5078');A.r(6,6,12,2,VM[1]);olhinhos(A,7,11,6);A.r(9,17,6,1,K);A.l(4,18,18,21,VD[1],2);A.r(16,19,3,3,AM[1])},
plac:A=>{A.r(11,12,2,11,MA[1]);A.r(2,2,20,11,CR[0]);A.r(2,12,20,1,CR[2]);A.r(5,5,14,2,VM[1]);A.r(5,9,9,2,VM[1])},
crua:A=>{A.s(12,13,10,8,PO,.05);for(const[x,y]of[[7,12],[14,9],[15,17],[9,18]]){A.r(x,y,2,1,PO[4]);A.d(x,y+1,PO[3])}}};
const MI24={};for(const k in M24)MI24[k]=img(ARTE[k]||px(24,24,M24[k]));
/* junta um desenho e um selo; o selo é riscado numa grade de 24 */
const cola=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.scale(2,2);x.imageSmoothingEnabled=false;x.drawImage(a,0,0,24,24);b(x);return img(c)};
GEN.forEach((g,i)=>[0,1,2,3,4,5,6,7,8].forEach(t=>{const cs=[['#e8a468','#b06a34'],FE,AM,VD,VM,['#fff','#443b36'],['#c9b2cd','#7a4fa0'],['#b9ecf2','#1f8ba3'],['#ffd0e6','#c2307d']][t],s=px(24,24,A=>{A.e(18.5,18.5,5.5,5.5,K);A.e(18.5,18.5,4.6,4.6,cs[1]);A.p([[18.5,15],[22,18.6],[15,18.6]],'#fff');A.r(17,18,3,3,'#fff')});UI['g'+i+'abcdefghi'[t]]=cola(SG[i],c=>c.drawImage(s,0,0))}));
/* ícones das melhorias extras: um desenho base e um símbolo no canto */
{const SI={mais:A=>{A.r(4,1,2,8,'#fff');A.r(1,4,8,2,'#fff')},dois:A=>{for(const x of[1,6]){A.r(x,2,1,1,'#fff')}A.p([[1,1],[3,1],[9,9],[7,9]],'#fff');A.p([[7,1],[9,1],[3,9],[1,9]],'#fff')},raio:A=>A.p([[5,0],[1,6],[4,6],[3,10],[9,4],[6,4],[7,0]],AM[1]),gota:A=>{A.p([[5,0],[1,6],[9,6]],FE[1]);A.e(5,6.4,3.8,3.2,FE[1])},relog:A=>{A.e(5,5,4.6,4.6,'#fff');A.r(4,2,1,4,K);A.r(4,5,3,1,K)},seta:A=>{A.p([[5,0],[10,5],[0,5]],'#fff');A.r(3,5,4,4,'#fff')},estr:A=>A.p([[5,0],[6.4,3.4],[10,4],[7.2,6.2],[8.2,10],[5,7.8],[1.8,10],[2.8,6.2],[0,4],[3.6,3.4]],AM[1]),cor:A=>{A.e(3,3.4,2.6,2.6,VM[1]);A.e(7,3.4,2.6,2.6,VM[1]);A.p([[.6,4.6],[9.4,4.6],[5,9.6]],VM[1])}};
const BA={pan:'pan',our:'our',bes:'bes',plac:'plac',trof:'trof',muda:'muda',m0:'dedo',m1:'mbr',m2:'bio',m3:'mou',m4:'dcos'};
const bola=(c,x,y,r,k='#371a12')=>{c.fillStyle=k;for(let j=0;j<24;j++)for(let i=0;i<24;i++)if((i+.5-x)**2+(j+.5-y)**2<=r*r)c.fillRect(i,j,1,1)};
for(const x of UPS){const k=x[8]?.k,s=x[8]?.s;
  if(k){const a=ARTE[BA[k[0]]],q=com(poucas,()=>px(10,10,A=>SI[k[1]](A),0));UI[x[0]]=cola(a,c=>{bola(c,18,18,6);c.drawImage(q,14,14,8,8)})}
  if(s)UI[x[0]]=cola(SG[s[0]],c=>{bola(c,16.5,16.5,7.5);bola(c,16.5,16.5,6.6,'#d3c8b6');c.drawImage(SG[s[1]],11,11,12,12)})}}
/* conquistas que ainda não estão na folha desenhada usam o ícone da melhoria correspondente */
const ACI={mil:'g1d',g150:'g4g',h200:'g0h',g50t:'g8d',u140:'f1',arv30:'n2',arv60:'n4',sex:'g9i',h250:'g0i',g200b:'g6h',g250:'g5i',vid100:'n3',mil2:'g1g'};
