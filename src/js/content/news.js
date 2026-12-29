/* ---------- NOVIDADES ---------- */
/* a mais nova primeiro. [número, versão, dia, título, ícone, itens]; cada item é [tipo, texto]: 0 novo, 1 melhoria, 2 correção.
   O número só cresce: é por ele que o jogo sabe o que a pessoa ainda não viu. A versão do topo tem que ser a do package.json (há teste) */
const NOVI=[
[114,'1.1.4','29 de dezembro','O Carnaval chegou mais cedo',()=>icoF(12),[[0,'Carnaval na fazenda até 14 de fevereiro: bandeirinhas, confete e desfile.'],[0,'Batata foliã: pegue uma no ar e ela pode deixar uma peça da fantasia. São 12, e o bônus fica para sempre.'],[0,'3 conquistas de Carnaval.'],[0,'Esta tela de novidades, que também fica nas opções.']]],
[113,'1.1.3','29 de dezembro','Batata de ouro',()=>imgO(2),[[0,'Uma batata de ouro por dia, no canto da cena. Ela cresce até com o jogo fechado.'],[0,'Use as batatas de ouro para subir o nível dos geradores para sempre.'],[0,'3 conquistas novas.']]],
[112,'1.1.2','29 de dezembro','Poderes supremos',()=>icoNo(60),[[0,'4 poderes sem limite de nível, nas pontas da árvore. Eles abrem no fim do jogo.'],[0,'4 conquistas novas.']]],
[111,'1.1.1','29 de dezembro','Fazenda maior',()=>IC[0],[[0,'28 melhorias para quem chega a 200 e a 250 unidades.'],[0,'13 conquistas novas.'],[1,'A lavoura mostra até 150 unidades de cada gerador.'],[2,'O jogo não trava mais depois de sair da árvore.'],[2,'O botão de comprar não foge mais quando você troca de melhoria.']]]];
const TPN=['Novo','Melhoria','Correção'];
