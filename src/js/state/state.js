/* ---------- ESTADO ---------- */
const novo=()=>({v:1,mg:3,b:0,run:0,all:0,era:0,g:GEN.map(()=>0),u:{},d:0,hap:70,gre:0,greves:0,ig:0,clk:0,raras:0,chefs:0,prg:0,cp:0,up:0,dc:0,mr:0,md:0,res:0,sem:0,gas:0,tree:{},sup:{},op:0,oq:0,oc:0,ol:{},cn:{},cf:0,ce:0,ca:0,cz:0,vn:NOVI[0][0],bf:[],mi:null,rv:{},tut:0,a:{},fim:0,qt:0,crt:0,c3:0,nt:0,sus:0,ex:null,mu:{},nd:0,ud:'',zt:0,zv:0,dt:0,cv:0,gv:0,uv:0,des:'',dv:{},tb:0,asc:0,nome:pick(NOMES),tp:0,snd:1,mus:1,tq:1,t:0,last:Date.now()});
const FICA=['res','sem','gas','tree','sup','op','oq','oc','ol','cn','cf','ce','ca','cz','vn','all','ig','clk','raras','chefs','prg','cp','up','dc','mr','md','mi','rv','greves','a','fim','nome','snd','mus','tq','tut','tp','tb','qt','dv','crt','c3','nt','sus','ex','mu','nd','ud','zt','dt'];
let S=novo(),aba='',fl='alb',lj=0,qtd=1,sel='',ouro=0,febre=0,praga=null,proxR=45,proxP=80,proxD=70,combo=0,quente=0,ultT=0,frio=0,ocioso=0,c3s=0,eraV=0;
const tem=k=>S.tree[k]?1:0,bon=i=>S.tp===i&&S.tb<=0?1:0,desc=()=>(tem('r4')?.9:1)*(tem('r10')?.95:1)*(bon(3)?.9:1);
const preco=i=>({base:GEN[i][2],discount:desc(),owned:S.g[i]}),cost=(i,n=1)=>Core.costOf(preco(i),n);
const maxN=i=>Core.affordable(preco(i),S.b);
const teto=i=>S.des==='mini'?Math.max(0,25-S.g[i]):1/0;
const qn=i=>Math.max(1,Math.min(teto(i),qtd||maxN(i)));
const mil=Core.milestoneBonus;
const u=k=>S.u[k]?1:0,gu=i=>2**(u('g'+i+'a')+u('g'+i+'b')+u('g'+i+'c')+u('g'+i+'e')+u('g'+i+'f')+u('g'+i+'g')+u('g'+i+'h')+u('g'+i+'i'))*(u('g'+i+'d')?1.5:1);
/* saves antigos: a semente passou a valer mais cara. Quem já tem poder na árvore não perde nenhum */
let pesou=0;const migra=s=>{if(!s.mg){s.sem=Math.round(s.sem*3.5);s.mg=1}if(s.mg<2){if(s.sem)pesou=1;s.gas=NOS.reduce((q,x)=>q+(s.tree[x[0]]?x[3]:0),0);if(s.sem)s.sem=Math.max(1,Math.round(s.sem/12));s.gas=Math.min(s.gas,s.sem);s.mg=2}if(s.mg<3){if(s.run>600||s.res)pesou=1;s.zt=s.dt=0;s.mg=3}};
const recado=()=>{if(pesou)diz('Universo maior','O jogo ficou bem mais longo: tudo custa mais e o fim está mais distante. Seus poderes e conquistas continuam.');pesou=0};
const bsem=n=>Core.plantedSeedBonus(Math.min(n,ARV));
const semp=()=>(1+bsem(S.gas)*.01)*(1+achB()+efs().fa*Object.keys(S.a).length)*(1+Object.keys(S.mu).length*(.02+.01*tem('p10')));
const acordo=()=>tem('c2')?.5:1;
const base=()=>bFan()*efs().pr*(1+.05*nsu('i1'))*(bon(2)?1.2:1)*(u('frit')?1.25:1)*(tem('c4')?1.15:1)*(u('primo')?1.1:1)*(u('adubo')?1.5:1)*(u('mist')?2:1)*(u('pure')?2:1)*(u('amido')?3:1)*(tem('p1')?1.15:1)*(tem('p4')?1.2:1)*semp();
const pg=()=>tem('p7')?25:50; /* quanto a greve tira, em % */
const humor=()=>S.era<3?1:.7+S.hap/100*(.6+efs().hb);
const cada=i=>GEN[i][3]*S.g[i]*mil(S.g[i])*gu(i)*(1+.01*(S.ol[i]||0))*(efs()['G'+i]||1)*parc(i)*base();
const ren=()=>GEN.reduce((s,g,i)=>s+cada(i),0); /* renda normal, sem efeitos passageiros */
const pps=()=>ren()*humor()*(S.des==='greve'?.5:S.gre?1-pg()/100:1)*(quente>0?1.5+efs().qp:1)*(ouro>0?ORO:1)*(praga?.95:1)*S.bf.reduce((a,b)=>a*b.x,1);
const clique=fant=>S.des==='dedo'&&S.g.some(x=>x)?0:(1+.05*nsu('i2'))*(bon(0)?1.25:1)*(febre>0&&!fant?FEB:quente>0?3:1)*(efs().cl*(tem('c3')?2:1)*(u('luva')?2:1)*(u('dedo')?3:1)*semp()*(ouro>0?ORO:1)+pps()*(.03*u('bio')+.05*u('dcos')+efs().cp+(fant?0:efs().ct)));
const dirC=()=>DIR[S.d][2]*acordo();
const alvo=()=>Core.moodTarget({era:S.era,rights:S.d,extra:tem('p3')*15+bon(1)*10+efs().ha});
/* sementes desta vida: cada uma pede bem mais batata que a anterior */
const msem=()=>1+.1*tem('r9')+.15*tem('r11')+.01*nsu('i4'),sementes=()=>Core.seedsFrom(S.run,msem()),paraSem=n=>Core.harvestForSeeds(n,msem());
const meta=i=>i>7?FIM:ERAS[i].at;
const segs=(s,min=2e3)=>Math.max(min,ren()*s);
const negCusto=()=>segs(45,5e3)*acordo();
const add=n=>{S.b+=n;S.run+=n;S.all+=n};
const feliz=n=>{if(n<0)n*=efs().hn;S.hap=Math.max(0,Math.min(100,S.hap+n))};
const efeito=(n,x,t)=>{S.bf=S.bf.filter(b=>b.n!==n);S.bf.push({n,x,t})};
const fimGreve=()=>{S.gre=0;diz('Fim da greve','Elas voltaram. Com cara feia, mas voltaram.');toca('ok');fechaDec(1);build()};

function step(dt){if(S.asc)return;
  S.t+=dt;S.tb=Math.max(0,S.tb-dt);const p=pps();add(p*dt);if(tem('c1'))add(clique(1)*(2+2*tem('c12'))*dt);
  ouro=Math.max(0,ouro-dt);febre=Math.max(0,febre-dt);if(S.bf.length){for(const b of S.bf)b.t-=dt;S.bf=S.bf.filter(b=>b.t>0)}
  if(S.era>=3){
    S.hap+=(alvo()-S.hap)*Math.min(1,dt/60);
    if(!S.gre&&S.hap<25){S.gre=1;S.greves++;S.gv++;toca('greve');chamaG=1;build()}
    if(S.gre&&S.hap>=40)fimGreve()
  }
  if(praga?.k==='chef')S.b*=1-.015*dt;
  let e=S.era;while(e<7&&S.run>=meta(e+1))e++;
  if(e!==S.era){S.era=e;diz('Era '+(e+1)+', '+ERAS[e].n,ERAS[e].s);toca('era');cenaEra(e);manchete(pick(NEWS[e]));build()}
  if(S.des&&S.era>=5)vence();
  if(!S.zv&&S.era===7&&S.run>=meta(8)){S.zv=1;S.zt=S.zt?Math.min(S.zt,S.t):S.t}
  if(S.era===7&&!S.fim&&S.run>=meta(8)){S.fim=1;if(started)final()}
  for(const a of ACH)if(!S.a[a[0]]&&a[3]()){S.a[a[0]]=1;if(started){aviso(a);toca(a[4]>1?'era':'ach');if(a[4]>1)manchete('Fazenda conquista "'+a[1]+'". Vizinhos fingem costume.');if(aba==='fol')folha()}}
}

