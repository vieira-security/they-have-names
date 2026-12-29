/* ---------- MAIS MELHORIAS ---------- */
/* níveis extras por gerador: 25, 60 e 100 unidades */
const UG2=[[['Pedra de amolar','Agora ela corta até conversa.'],['Mil enxadas, um sonho','O sonho é batata.'],['A Enxada Original','Estava no museu. Estava.']],
[['Rádio de pilha','Só pega futebol de 1974.'],['Excursão da terceira idade','Desceram do ônibus já plantando.'],['Vizinhança infinita','Todo mundo é vizinho de alguém.']],
[['Farol de milha','Assusta as batatas certas.'],['Trator de dois andares','O de cima só observa.'],['Trator que se dirige','Ele pediu para não perguntar aonde vai.']],
[['Óleo novo','O antigo tinha nome e aniversário.'],['Sabor misterioso','Nem a fábrica sabe. Está vendendo.'],['Chip de um metro','Um por pacote. Dobrado.']],
[['Hora do lanche','Não comente o que elas comem.'],['Plano de carreira','Começa embaixo da terra. Sobe pouco.'],['Batata com MBA','Fala "sinergia" enquanto descasca.']],
[['Coral afinado','Dó, ré, mi, fritas.'],['Relíquia sagrada','Um chip em formato de santo.'],['Catedral de purê','Tombada. Literalmente, uma vez por mês.']],
[['Trote saudável','Rolar ladeira abaixo, com capacete.'],['Congresso internacional','Tema: raiz. Só raiz.'],['Prêmio Nobel de Amido','Categoria criada por elas, para elas.']],
[['Janela panorâmica','Dá para ver a horta daqui.'],['Frota estelar','Todos os foguetes se chamam Tubérculo.'],['Motor de casca','Quanto mais descasca, mais voa.']],
[['Atmosfera de manteiga','Previsão: derretido, com sal.'],['Órbita gourmet','Gira devagar, para dourar.'],['Galáxia caseira','Receita da avó. Rende bilhões.']],
[['Buraco com tampa','Por segurança. E para manter quente.'],['Dois buracos','Um come o outro. Estão felizes.'],['O outro lado','É uma cozinha. Sempre foi uma cozinha.']],
[['Poupança de raiz','Rende devagar, mas rende enterrada.'],['Bolsa de tubérculos','Em alta. Alguém regou.'],['Moeda própria','Vale uma batata. Pesa uma batata.']],
[['Espelho no corredor','Elas acenam. Todas ao mesmo tempo.'],['Clone com iniciativa','Fez outro clone. Escondido.'],['Exército amigável','Marcham em silêncio. Bem amigável.']],
[['Fuso da horta','Lá é sempre hora de colher.'],['Terça-feira extra','Ninguém pediu. Rendeu bem.'],['Paradoxo da avó','A receita veio antes da avó.']],
[['Leis da física opcionais','Mantiveram só a da manteiga.'],['Big Bang em fogo baixo','Treze bilhões de anos, mexendo sempre.'],['Boneca de universos','Dentro tem outro. Dentro tem você.']]];
/* sexto nível: 150 unidades */
const UG3=[['Enxada aposentada','Agora dá palestras.'],['Vizinho lendário','Dizem que nunca dormiu. Só cochilou.'],['Trator voador','O manual não proibia.'],['Chip infinito','Ninguém achou a ponta.'],['Operária-chefe','Manda em todas. Inclusive em você.'],['Santa Batata em pessoa','Apareceu. Pediu sal.'],['Reitora vitalícia','A vida dela é longa. Já brotou três vezes.'],['Foguete de dois purês','Um para ir. Outro para o lanche.'],['Planeta com recheio','Requeijão até o núcleo.'],['Buraco negro de estimação','Já comeu dois sofás.'],['Banco central da horta','Imprime batata. Literalmente.'],['A original','Estava no fundo da sala, quieta.'],['Relógio que anda para o lado','São quinze para batata.'],['Multiverso de gaveta','Fica junto das pilhas usadas.']];
const NU2=[25,60,100],CU2=[700,12e4,4e7];
GEN.forEach((g,i)=>UG2[i].forEach((x,t)=>UPS.push(['g'+i+'def'[t],x[0],g[0]+(t?' rende o dobro.':' rende 50% a mais.'),+(g[2]*CU2[t]).toPrecision(2),g[4],i,NU2[t],x[1]])));
GEN.forEach((g,i)=>UPS.push(['g'+i+'g',UG3[i][0],g[0]+' rende o dobro.',+(g[2]*4e10).toPrecision(2),g[4],i,150,UG3[i][1]]));
/* sétimo e oitavo níveis, para depois do fim: 200 e 250 unidades */
const UG4=[['Museu da Enxada','Entrada: uma batata. Saída: também.'],['Bairro inteiro','O carteiro desistiu.'],['Engarrafamento rural','Ninguém buzina. Todos pensam em buzinar.'],['Polo industrial','A fumaça tem gosto de sal.'],['Hora extra eterna','O relógio também foi contratado.'],['Vaticano do amido','Fumaça branca: estão fritando.'],['Doutorado em si mesma','A banca era composta por batatas. A tese também.'],['Trânsito orbital','Multa por excesso de purê.'],['Sistema solar rústico','O sol fica no meio, dourando.'],['Horizonte de eventos lotado','Tem fila para entrar. Não tem saída.'],['Agência em cada canteiro','A porta giratória gira sozinha.'],['Censo impossível','Todas responderam "eu".'],['Ontem de novo','O relatório de amanhã já foi entregue.'],['Armário de universos','Os do inverno ficam em cima.']];
const UG5=[['A última enxada','Não é. Mas ela gosta do título.'],['Vizinhos até o horizonte','O horizonte também é vizinho.'],['Trator filosófico','Está ligado. Mas está indo?'],['Chip original','Todos os outros são cópia deste.'],['Batata aposentada','Voltou no dia seguinte. Tédio.'],['Milagre em série','Um por turno, com nota fiscal.'],['Biblioteca de cascas','Silêncio, por favor. Elas estão lendo você.'],['Foguete que volta','Trouxe lembrancinha: outro foguete.'],['Constelação da Batata','Fica à esquerda de tudo.'],['Fundo do buraco','Tinha um bilhete: "volte sempre".'],['Economia de uma batata só','Ela está em alta. Consigo mesma.'],['Todo mundo é ela','Você também. Confira a orelha.'],['Fim da fila do tempo','O próximo atendimento foi ontem.'],['Tudo cabe','Sobrou espaço para mais uma.']];
[[UG4,200,'h',3e13],[UG5,250,'i',2.5e16]].forEach(([l,n,k,c])=>GEN.forEach((g,i)=>UPS.push(['g'+i+k,l[i][0],g[0]+' rende o dobro.',+(g[2]*c).toPrecision(2),g[4],i,n,l[i][1]])));
/* parcerias: dois geradores vizinhos se ajudam */
const PAR=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[10,6],[7,11],[8,12],[9,13]];
[['Enxada emprestada','O vizinho devolve. Um dia.'],['Vovô no volante','Quarenta por hora, em qualquer marcha.'],['Entrega direta','O trator entra na fábrica. Pela parede.'],['Linha de montagem','Elas montam o pacote das outras. Clima ruim.'],['Missa do turno','Rezam pela hora extra.'],['Teologia aplicada','A fé move montanhas de amido.'],['Engenharia de foguete','Não é tão difícil, dizem as batatas.'],['Rota comercial','Foguete vai cheio, volta frito.'],['Jantar cósmico','O buraco sempre repete o prato.'],
['Conta universitária','Taxa zero. Juros em amido.'],['Tripulação idêntica','O crachá é o mesmo. Economiza.'],['Turismo no passado','O planeta era só um tubérculo.'],['Buraco no bolso','Um está dentro do outro. Não se sabe qual.']]
.forEach((x,n)=>{const[i,j]=PAR[n];UPS.push(['s'+n,x[0],`${GEN[i][0]} e ${GEN[j][0]}: cada unidade de um dá +1% ao outro.`,+(GEN[j][2]*60).toPrecision(2),GEN[j][4],null,0,x[1],{c:()=>S.g[i]>=10&&S.g[j]>=10,t:`Tenha 10 de ${GEN[i][0]} e 10 de ${GEN[j][0]}.`,s:[i,j]}])});
/* o resto: [id, nome, descrição, custo, era, piada, condição, como liberar, ícone, efeito] */
const nA=()=>Object.keys(S.a).length,tq=n=>[()=>S.clk>=n,`Dê ${n.toLocaleString('pt-BR')} toques na batata.`],fama=n=>[()=>nA()>=n,`Tenha ${n} conquistas.`],qt1=[()=>S.qt>0,'Ferva a batata uma vez.'],sempre=[()=>true,''];
[['t0','Dedo aquecido','Toque rende 50% a mais.',180,0,'Alongamento de três segundos. Já é atleta.',tq(100),['m0','mais'],{cl:1.5}],
['t1','Unha cortada','Toque rende 50% a mais.',2500,1,'Menos arranhão, mais respeito.',tq(250),['m1','mais'],{cl:1.5}],
['t2','Dedo mindinho','Toque rende o dobro.',2e4,1,'Ele sempre quis participar.',tq(500),['m2','mais'],{cl:2}],
['t3','As duas mãos','Cada toque rende também 1% da produção.',2e5,2,'A outra estava só olhando.',tq(900),['m0','dois'],{cp:.01}],
['t4','Cotovelo auxiliar','Toque rende o dobro.',3e6,3,'Pouca precisão, muita vontade.',tq(1400),['m1','dois'],{cl:2}],
['t5','Dedo sindicalizado','Cada toque rende também 1% da produção.',5e7,4,'Tem direito a pausa. Não usa.',tq(2000),['m2','dois'],{cp:.01}],
['t6','Aperto de mão oficial','Cada toque rende também 2% da produção.',1.5e9,5,'Protocolo: aperta, sacode, colhe.',tq(2800),['m3','mais'],{cp:.02}],
['t7','Luva de astronauta','Toque rende o triplo.',3e10,6,'Não sente nada. Aperta tudo.',tq(3800),['m2','estr'],{cl:3}],
['t8','Toque telepático','Cada toque rende também 3% da produção.',6e11,7,'Você pensa. Ela já sabe.',tq(5000),['m4','estr'],{cp:.03}],
['t9','O Dedo','Cada toque rende também 5% da produção.',4e12,7,'Existe um. Aponta para você.',tq(7000),['m3','estr'],{cp:.05}],
['d5','Dedo curioso','Cada toque seu rende também 2% da produção.',6e3,1,'Só queria ver o que acontece.',tq(300),['m0','gota'],{ct:.02}],
['d0','Dedo hipnotizado','Cada toque seu rende também 2% da produção.',8e6,3,'Não consegue parar. Nem quer.',tq(1100),['m0','relog'],{ct:.02}],
['d1','Calo de estimação','Cada toque seu rende também 2% da produção.',1.2e8,4,'Tem nome. Todo mundo aqui tem.',tq(1700),['m1','cor'],{ct:.02}],
['d2','Toque presidencial','Cada toque seu rende também 3% da produção.',4e9,5,'Assinado em três vias.',tq(2400),['m2','raio'],{ct:.03}],
['d3','Dedo em gravidade zero','Cada toque seu rende também 4% da produção.',1.2e11,6,'Ele vai. A batata vem.',tq(3200),['m3','gota'],{ct:.04}],
['d4','Impressão digital cósmica','Cada toque seu rende também 6% da produção.',1.5e12,7,'Combina com a galáxia mais próxima.',tq(4200),['m4','mais'],{ct:.06}],
['c0','Dedo certeiro','Toque crítico: 6% de chance.',4e3,1,'Mira no olho. O da batata.',sempre,['m0','raio'],{cr:.02}],
['c1','Unha afiada','Toque crítico vale 15 vezes.',7e5,2,'Corta sem querer. Quase sempre.',sempre,['m1','raio'],{cx:5}],
['c2','Dedo da sorte','Toque crítico: mais 3% de chance.',9e7,4,'Tem um trevo tatuado.',sempre,['m3','raio'],{cr:.03}],
['c3','Toque de Midas','Toque crítico vale 10 vezes mais que antes.',4e10,6,'Tudo vira ouro. Inclusive o almoço.',sempre,['m3','gota'],{cx:10}],
['q0','Panela de ferro','Batata quente dura 3 s a mais.',9e3,1,'Pesa mais que o fogão.',qt1,['pan','relog'],{qd:3}],
['q1','Fogo baixo','A barra de calor enche 25% mais rápido.',2.5e5,2,'Paciência também cozinha.',qt1,['pan','seta'],{qe:.25}],
['q2','Abanador','A batata esfria 40 s mais cedo.',6e6,3,'Um vizinho abana. Ele gosta.',qt1,['pan','gota'],{qr:40}],
['q3','Azeite do bom','Batata quente: produção +100% em vez de +50%.',2e8,4,'Só para ocasiões. Toda hora é ocasião.',qt1,['pan','mais'],{qp:.5}],
['q4','Fritadeira sem óleo','Batata quente dura 5 s a mais.',1.2e10,6,'É um secador com autoestima.',qt1,['pan','dois'],{qd:5}],
['q5','Geladeira orbital','A batata esfria 50 s mais cedo.',7e11,7,'O espaço é frio. E de graça.',qt1,['pan','estr'],{qr:50}],
['a0','Rede de pesca','Batatas raras ficam 5 s a mais na tela.',7e4,2,'Pesca em terra. Funciona melhor.',sempre,['our','relog'],{rt:5}],
['a1','Ímã de batata','Batatas raras vêm 20% mais rápido.',5e6,3,'Também atrai o trator.',sempre,['our','seta'],{rf:.2}],
['a2','Banho de ouro','A batata dourada dura 10 s a mais.',9e8,5,'Morno, com sais.',sempre,['our','mais'],{ro:10}],
['a3','Paparazzi','Batata famosa e infiltrada rendem o dobro.',3e10,6,'Saem de trás de cada arbusto.',sempre,['our','raio'],{rx:2}],
['p0','Botas de borracha','Espantar pragas paga o dobro.',6e4,2,'O besouro ouve chegando.',sempre,['bes','mais'],{pg:2}],
['p1','Spray de alho','Você tem 6 s a mais contra pragas.',1.2e6,2,'Afasta besouro, fungo e visita.',sempre,['bes','relog'],{pt:6}],
['h0','Terapia em grupo','Felicidade 5 pontos mais alta.',4e6,3,'Todas falam da mesma panela.',sempre,['plac','cor'],{ha:5}],
['h1','Rede na varanda','Batata feliz produz até 15% a mais.',1.2e8,4,'Balança sozinha. Ninguém pergunta.',sempre,['plac','mais'],{hb:.15}],
['h2','Ouvidoria','Recusar pedidos irrita metade.',2e9,5,'"Sua reclamação é muito importante."',sempre,['plac','relog'],{hn:.5}],
['h3','Meditação','Felicidade 10 pontos mais alta.',9e10,6,'Elas já eram boas em ficar paradas.',sempre,['plac','estr'],{ha:10}],
['f0','Faixa na porta','Cada conquista rende mais 1% de produção.',1.5e4,1,'"Melhor batata da rua." A rua tem duas casas.',fama(4),['trof','mais'],{fa:.01}],
['f1','Entrevista no rádio','Cada conquista rende mais 1% de produção.',8e6,3,'Perguntaram a receita. Ficou um silêncio.',fama(8),['trof','raio'],{fa:.01}],
['f2','Biografia autorizada','Cada conquista rende mais 2% de produção.',6e9,5,'Autorizada por elas. Você nem aparece.',fama(12),['trof','dois'],{fa:.02}],
['f3','Feriado com seu nome','Cada conquista rende mais 2% de produção.',2e12,7,'Escreveram errado. Oficializaram.',fama(16),['trof','estr'],{fa:.02}],
['n0','Irrigação','Produção +15%.',6e3,1,'Água. Revolucionário.',sempre,['muda','gota'],{pr:1.15}],
['n1','Terra preta','Produção +20%.',4e5,2,'Era só não limpar a terra.',sempre,['muda','mais'],{pr:1.2}],
['n2','Segunda safra','Produção +25%.',5e7,4,'A primeira ficou com ciúme.',sempre,['muda','dois'],{pr:1.25}],
['n3','Clima controlado','Produção +30%.',1.5e10,6,'Chove só quando elas pedem.',sempre,['muda','raio'],{pr:1.3}],
['n4','Gravidade ajustável','Produção +40%.',9e11,7,'Colhe para cima. Economiza coluna.',sempre,['muda','estr'],{pr:1.4}],
['o0','Galo noturno','Fora do jogo rende por até 12 horas.',2e6,3,'Canta às três. Todos trabalham de raiva.',sempre,['muda','relog'],{of:14400}]
].forEach(x=>UPS.push([x[0],x[1],x[2],+(x[3]*RIT[x[4]]).toPrecision(2),x[4],null,0,x[5],{c:x[6][0],t:x[6][1],k:x[7]},x[8]]));
/* soma os efeitos das melhorias compradas; só recalcula quando a lista muda */
let EFu=null,EFn=-1,EF={},FEB=12,ORO=7;const MULT=['cl','pr','rx','pg','hn'];
const efs=()=>{const n=Object.keys(S.u).length+Object.keys(S.tree).length*1e3;if(EFu===S.u&&EFn===n)return EF;EFu=S.u;EFn=n;EF={cl:1,pr:1,rx:1,pg:1,hn:1,cp:0,ct:0,fd:0,fc:0,fx:0,ox:0,cr:0,cx:0,qd:0,qe:0,qr:0,qp:0,rt:0,rf:0,ro:0,pt:0,ha:0,hb:0,fa:0,of:0};for(const x of UPS)if(S.u[x[0]]&&x[9])junta1(x[9]);for(const x of NOS)if(S.tree[x[0]]&&x[8])junta1(x[8]);FEB=12+EF.fx;ORO=7+EF.ox;return EF},junta1=e=>{for(const k in e)EF[k]=k[0]==='G'?(EF[k]||1)*e[k]:MULT.includes(k)?EF[k]*e[k]:EF[k]+e[k]};
const LIG=GEN.map((_,i)=>PAR.flatMap(([a,b],n)=>a===i?[['s'+n,b]]:b===i?[['s'+n,a]]:[]));
const parc=i=>{let v=1;for(const[k,j]of LIG[i])if(S.u[k])v*=1+S.g[j]*.01;return v};
const FRIO=()=>180-efs().qr,QD=()=>8+efs().qd;
const vis=x=>x[4]<=S.era&&(x[5]==null||S.g[x[5]]>=x[6])&&(!x[8]||x[8].c());
