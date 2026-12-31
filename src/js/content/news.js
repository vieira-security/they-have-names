/* ---------- NOVIDADES ---------- */
/* a mais nova primeiro. [número, versão, dia, título, capa, abertura, itens]; cada item é [tipo, texto]: 0 novidade, 1 melhoria, 2 correção.
   O número só cresce: é por ele que o jogo sabe o que a pessoa ainda não viu. A versão do topo tem que ser a do package.json (há teste) */
const NOVI=[
[115,'1.1.8','29 de dezembro','O Carnaval já tem data',()=>`<div class="ban">${'<i class="c0"></i>'.repeat(11)}</div><i class="c3"></i><span><i class="c2"></i>${icoF(12)}</span><i class="c1"></i>`,'As batatas já escolheram a fantasia. A festa começa em 1º de fevereiro e vai até o último dia do mês.',[
 [0,'Em fevereiro: bandeirinhas, confete, carro alegórico e chapéu de festa para todo mundo.'],[0,'Batata foliã: pegue uma no ar e ela pode deixar uma peça da fantasia.'],[0,'São 12 peças. Cada uma dá mais 1% de produção, e o bônus fica para sempre.'],[0,'3 conquistas de Carnaval.'],[0,'Esta página de novidades, que também fica nas opções.'],[1,'Expedições e museu ganharam uma aba própria, na mala lá em cima.'],[1,'As janelas do jogo ficaram mais fáceis de rolar.'],[1,'No site, um aviso aparece quando sai uma versão nova.'],[2,'A tela não treme mais a cada compra.'],[2,'O jogo não fica mais pesado no fim, com a fazenda cheia e em telas grandes.']]],
[113,'1.1.3','29 de dezembro','Batata de ouro',()=>imgO(0)+imgO(1)+imgO(2),'Nasceu uma batata diferente no canto da fazenda. Ela não tem pressa nenhuma.',[
 [0,'Uma batata de ouro por dia. Ela cresce até com o jogo fechado.'],[0,'Use as batatas de ouro para subir o nível dos geradores para sempre.'],[0,'3 conquistas novas.']]],
[112,'1.1.2','29 de dezembro','Poderes supremos',()=>icoNo(60)+icoNo(61)+icoNo(62)+icoNo(63),'Para quem já zerou o jogo, completou a árvore e perguntou: e agora?',[
 [0,'4 poderes sem limite de nível, nas pontas da árvore. Eles abrem no fim do jogo.'],[0,'4 conquistas novas.']]],
[111,'1.1.1','29 de dezembro','Fazenda maior',()=>IC.slice(0,6).join(''),'Mais espaço, mais melhorias e menos tropeços.',[
 [0,'28 melhorias para quem chega a 200 e a 250 unidades.'],[0,'13 conquistas novas.'],[1,'A lavoura mostra até 150 unidades de cada gerador.'],[2,'O jogo não trava mais depois de sair da árvore.'],[2,'O botão de comprar não foge mais quando você troca de melhoria.']]]];
const TPN=['O que há de novo','Melhorias','Correções'];
