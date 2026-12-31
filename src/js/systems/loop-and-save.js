/* ---------- LAÇO E SAVE ---------- */
let started=0,lt=0,ls=0;
/* só no canal /beta/, que tem save próprio: abrir com ?era8 começa numa fazenda pronta, perto do fim. No jogo de verdade fica vazio */
const TESTE=null;
function save(){S.last=Date.now();try{localStorage.setItem('batata-clicker',JSON.stringify(S))}catch{}}
function calor(d){if(quente>0)quente=Math.max(0,quente-d);else if(frio>0){frio=Math.max(0,frio-d);if(!frio)diz('Esfriou','Dá para ferver a batata de novo.')}else if(performance.now()-ultT>900)combo=Math.max(0,combo-d*.1)}
function loop(){try{volta1()}catch(e){falha(e,'loop')}}
function volta1(){const n=Date.now(),d=(n-lt)/1000;lt=n;if(S.asc)return;if(d>30){ausente(d);step(.1)}else step(Math.min(d,30));
  calor(d);if(!document.hidden&&d<5)ocioso+=d;if(d<5)sustos(d);
  if(!document.hidden&&d<5){const livreJ=!D&&!praga&&!$('dlg').open&&!emCena&&!$('fim').className;proxR-=d;if(!S.gre)proxP-=d;if(S.era>=3&&!D)proxD-=d;
    if(chamaG&&livreJ){chamaG=0;if(S.gre)greve()}else if(livreJ){
    if(proxR<0){proxR=(50+R()*50)/(u('trevo')?2:1)/(tem('s1')?2:1)/(bon(5)?1.5:1)/(1+efs().rf);rara()}
    else if(proxP<0){proxP=S.des==='praga'?14+R()*12:(90+R()*70)*(tem('s3')?2:1);if(S.era>=1&&!S.gre)novaPraga()}
    else if(proxD<0){proxD=110+R()*70;novaDecisao()}}
    pragaRelogio(d);decRelogio(d);narra(d)}
  volta();if((ls+=d)>5){ls=0;vemissoes();save()}draw();temNovidade()}
function start(){
  const veio=chegada();let o=null;try{o=JSON.parse(localStorage.getItem('batata-clicker'))}catch{}
  if(TESTE&&location.search==='?era8'){o={...TESTE,last:Date.now()};history.replaceState(null,'',location.pathname)}
  const escolhe=veio&&o?.all>0;if(veio&&!escolhe){recebe(veio);o=JSON.parse(JSON.stringify(veio))}
  if(o?.v===1){S=Object.assign(novo(),{mg:0},o);while(S.g.length<GEN.length)S.g.push(0);if(S.m)S.b+=S.m;delete S.m;delete S.rs;for(const k of['dem','fm','pure','vd','auto'])delete S[k];if(S.era<3)delete S.rv.mid;if(S.mi?.k.includes('vd'))S.mi=null;migra(S);if(!temTipo(S.tp))S.tp=0;if(o.uv==null){S.uv=S.gv=1;S.cv=1e6}/* vida começada antes destas conquistas não conta para as de vida limpa */if(S.all>2000){S.tut=9;S.rv={loja:1,lav:1,mel:1,...S.rv}}}
  if(o?.v===1&&o.vn==null)S.vn=0;
  if(!S.mus)S.snd=0;menu();cena();build();started=1;recado();missoes();if(o?.v)ausente((Date.now()-S.last)/1000);
  lt=Date.now();roda();setInterval(loop,100);if(S.asc)arvore(1);prepara();if(escolhe)duasFazendas(veio);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else temVersao()});setInterval(temVersao,6e4);setTimeout(temVersao,15e3)}
/* para testar no console: batata.S.b=1e9, batata.passa(60), batata.rara(), batata.novaPraga(), batata.novaDecisao(), batata.greve() */
window.batata={diagnostico,falha,get eco(){return eco},temVersao,NOVI,telaOuro,voltar,parte,abreMala,volta,EXP,proxima,tempo,cartao,quadroCena,escreve,final,cenaEra,ausente,codigo,limpo,TIPOS,DES,quente:()=>quente,efs,UI,ACH,get frio(){return frio},set frio(v){frio=v},get S(){return S},passa:s=>{for(let i=0;i<s;i++)step(1);draw()},act,vai,cost,pps,clique,alvo,sementes,vis,gu,ERAS,GEN,UPS,DIR,NOS,rara,novaPraga,novaDecisao,greve,responde,cena,build,palco,lavoura,get D(){return D}};
start();
}