/* ---------- CONTEÚDO: mexa aqui para balancear ---------- */
const ERAS=[
{n:'Quintal',at:0,s:'Você planta uma batata. É só uma batata. Vai ficar tudo bem.'},
{n:'Fazenda',at:600,s:'Tratores, irrigação e vizinhos desconfiados. Tudo normal.'},
{n:'Indústria',at:2e4,s:'Tá crescendo rápido demais. Alguém devia ter anotado isso.'},
{n:'O despertar',at:5e5,s:'Uma batata se mexeu sozinha. Depois outra falou "oi".'},
{n:'Sociedade batata',at:1e7,s:'Elas pediram salário, fundaram um sindicato e uma religião. Nessa ordem.'},
{n:'Batatocracia',at:2.5e8,s:'As batatas elegeram um presidente. Você agora é conselheiro. Sem voto.'},
{n:'Espaço',at:6e9,s:'Marte tem solo ruim. As batatas disseram: "a gente dá um jeito".'},
{n:'Batata cósmica',at:3e11,s:'Você olha para as estrelas. As estrelas têm casca.'}];
const FIM=8e15;
const GEN=[
['Enxada enferrujada','Era do seu avô. Ainda tem o sangue dele.',15,.4,0],
['Vizinho aposentado','Planta batata em troca de conversa.',110,3,0],
['Trator','Faz barulho, assusta galinhas, colhe batatas.',1300,20,1],
['Fábrica de chips','Batatas entram inteiras, saem crocantes. Não pergunte.',16e3,130,2],
['Batata operária','Uma batata que colhe outras batatas. Ética questionável.',3e5,900,3],
['Igreja da Santa Batata','Fiéis plantam batatas por fé.',3.6e6,7500,4],
['Universidade Batatal','Formando PhDs em tubérculos.',6e7,7e4,4],
['Foguete-batata','Movido a purê comprimido.',9e8,8e5,5],
['Planeta-batata','É um planeta. É uma batata. É os dois.',2.2e10,1e7,6],
['Buraco negro de amido','Ninguém sabe o que acontece lá dentro.',8e10,1.1e8,7],
/* os quatro abaixo chegaram depois: ficam no fim para não bagunçar jogos salvos; a loja mostra por preço */
['Banco da Batata','Juros compostos. E descascados.',1.5e7,2.4e4,4],
['Fazenda de clones','Todas dizem que são a original.',2.4e9,1.9e6,5],
['Máquina do tempo','Traz batatas de ontem. Elas já sabem.',5e10,2e7,6],
['Universo de bolso','Cabe na mão. Não aperte.',2.6e11,4.2e8,7]];
const UPS=[
['luva','Luva de jardim','Clique vale o dobro.',40,0],
['dedo','Dedo treinado','Clique vale o triplo.',900,1],
['primo','Barraquinha do primo','Produção +10%. Ele jura que é família.',5e3,1],
['adubo','Adubo suspeito','Produção +50%. O cheiro é parte do processo.',2e4,2],
['bio','Dedo biônico','Cada clique rende também 3% da produção.',9e4,2],
['trevo','Trevo de quatro batatas','Batatas raras aparecem duas vezes mais.',5e5,3],
['espanta','Espantalho sindicalizado','Pragas somem com um toque só.',6e6,4],
['frit','Fritadeira estatal','Produção +25%. O governo jura que o óleo é novo.',7e7,5],
['mist','Adubo místico','Produção em dobro. Brilha no escuro.',4e8,5],
['pure','Turbina de purê','Produção em dobro, com grumos.',8e9,6],
['dcos','Dedo cósmico','Cada clique rende mais 5% da produção.',9e10,7],
['amido','Amido escuro','Produção em triplo. A física pediu para sair.',4e11,7]];
const DIR=[
['Folga aos domingos','Elas passam o dia deitadas. Como antes, mas de propósito.',2e5],
['Sindicato','A primeira pauta é sobre o purê.',1.5e6],
['Dia da Batata','Feriado nacional. Ninguém come nada frito.',2e7],
['Vale-terra','Terra premium, sem minhoca fofoqueira.',2.5e8],
['Aposentadoria com 90 dias','Antes de brotar, no máximo.',4e9],
['Direito de não virar purê','Constitucional. O artigo é o primeiro.',7e10]];
const ACH=[
['tub','Tubérculo iniciante','Colheu 100 batatas',()=>S.all>=100],
['rem','Purê de remorso','Ignorou uma greve inteira',()=>S.ig>0],
['nom','Elas têm nomes','Chegou à Era 4',()=>S.era>=3],
['gre','Greve geral','Deixou as batatas infelizes demais',()=>S.greves>0],
['ded','Seu dedo pediu demissão','Clicou 10.000 vezes',()=>S.clk>=1e4],
['our','Febre do ouro','Pegou 5 batatas raras',()=>S.raras>=5],
['chef','Sacré bleu','Expulsou o chef francês',()=>S.chefs>0],
['paz','Paz na terra','Felicidade em 90 ou mais',()=>S.era>=3&&S.hap>=90],
['rep','Elas lembram','Replantou pela primeira vez',()=>S.res>0],
['eu','Eu sou a batata','Zerou o jogo',()=>S.fim]];
const NEWS=[
['Agricultor local tem uma batata. Ninguém liga.','Vizinha elogia quintal: "quanta terra".','Batata cresce. Cientistas dizem que é isso mesmo.'],
['Agricultor local tem batatas demais. Vizinhos preocupados.','Galinhas entram com ação contra trator.','Preço do saco cai. O saco não comenta.'],
['OMS recomenda: no máximo 47 batatas por refeição.','Fábrica nega que as batatas estejam olhando.','Cheiro de fritura já é visível do espaço.'],
['Batata se recusa a virar purê. "É meu corpo", declarou.','Batata diz "oi". Dono finge que não ouviu.','Batatas exigem ser chamadas de "tubérculos", não de "comida".'],
['Sindicato das Batatas pede assento na janela.','Missa da Santa Batata lota. Coro desafina em dó de casca.','Batata abre conta no banco. Gerente sua frio.'],
['Batata é eleita vereadora em Minas Gerais.','Presidente Batata promete: "raízes para todos".','Oposição é acusada de ser batata-doce.'],
['NASA confirma: Marte agora é 60% batata.','Astronauta ouve batida na porta. Era batata.','Lua pede para não ser incluída.'],
['Físicos: o universo tem casca, e ela é fina.','Telescópio aponta para o infinito. O infinito acena.','Notícia de última hora: você também. Sempre foi.']];
const LEMB=['Elas lembram, sabia? Lembram de tudo.','"Você de novo", disse uma semente.','Elas já sabem onde fica a enxada. Escondem.','Desta vez elas trouxeram uma ata da vida passada.'];

