/* ---------- MELHORIAS DE GERADOR: 3 por gerador, liberadas em 5, 15 e 40 unidades ---------- */
const UG=[[['Cabo novo','O velho tinha história. E farpas.'],['Enxada dupla','Duas enxadas, um cabo, zero segurança.'],['Enxada a laser','Seu avô aprovaria. Seu avô tinha medo.']],
[['Cafezinho','Eles rendem mais e contam a mesma história.'],['Dominó às seis','Todos correm para acabar antes.'],['Aposentadoria dupla','Agora são aposentados de se aposentar.']],
[['Pneu bom','Descobriram que era redondo.'],['Rádio sertanejo','O trator chora. Mas acelera.'],['Trator tunado','Rebaixado. Não passa em nenhuma terra.']],
[['Esteira rápida','As batatas acham que é brinquedo.'],['Turno da noite','As máquinas têm medo do escuro.'],['Ar no pacote','Produto principal: ar. Batata é brinde.']],
[['Capacete com lanterna','Para ver o que está fazendo com as primas.'],['Crachá','Agora todas se chamam Batata, matrícula 04.'],['Funcionária do mês','É sempre a mesma. As outras desconfiam.']],
[['Sino maior','Toca em dó de casca.'],['Dízimo em amido','Dez por cento, ralado.'],['Milagre da multiplicação','Era só adubo. Ninguém contou.']],
[['Biblioteca','Todos os livros são de receita. Clima tenso.'],['Bolsa-raiz','Para quem vem de baixo. Bem de baixo.'],['Pós-doutorado','Tese: "Eu, tubérculo: uma autoetnografia".']],
[['Purê aditivado','Com um toque de noz-moscada orbital.'],['Segundo estágio','É outra batata embaixo da primeira.'],['Dobra espacial','Dobraram o espaço em formato de chips.']],
[['Lua de alho','Combina. Astronomicamente.'],['Anel de cebola','Tecnicamente um anel.'],['Sistema solar completo','O sol está dourando por igual.']],
[['Horizonte crocante','Quem passa dele não volta. Mas estala.'],['Tempo de forno','Uma hora lá dentro são sete anos aqui.'],['Singularidade temperada','Densidade infinita, sal a gosto.']],
[['Cofre com cheiro','Ninguém rouba. Ninguém entra.'],['Cartão de amido','Aceito em toda a horta. Derrete no sol.'],['Gerente simpático','Ofereceu café. Era caldo.']],
[['Etiqueta com número','A número 1 anda insuportável.'],['Cópia da cópia','Um pouco mais clara. Igualmente crocante.'],['Festa de aniversário única','Um bolo só. Quatro mil velas.']],
[['Ponteiro calibrado','Agora erra só por uma década.'],['Colher antes de plantar','Economiza semente. Confunde todo mundo.'],['Reunião com você mesmo','Vocês discordaram.']],
[['Zíper dimensional','Emperra sempre na mesma galáxia.'],['Bolso fundo','Tem uma moeda lá embaixo. E um império.'],['Universo reserva','Para o caso de cair este.']]];
/* RITMO: quanto cada era encarece. Aumente para o jogo durar mais */
const RIT=[1,2,5,14,40,110,300,800],META=[1, 2, 5, 14, 40, 110, 300, 700];
GEN.forEach(g=>g[2]=Math.round(g[2]*(g[4]?RIT[g[4]]:1)));UPS.forEach(x=>x[3]*=RIT[x[4]]*(x[4]>1?2:1));DIR.forEach((d,i)=>d[2]*=RIT[Math.min(7,3+i)]/2);ERAS.forEach((e,i)=>e.at*=META[i]);
const ORD=GEN.map((_,i)=>i).sort((a,b)=>GEN[a][2]-GEN[b][2]);
const NU=[5,15,40],CU=[12,120,4000];
GEN.forEach((g,i)=>UG[i].forEach((x,t)=>UPS.push(['g'+i+'abc'[t],x[0],g[0]+' rende o dobro.',+(g[2]*CU[t]).toPrecision(2),g[4],i,NU[t],x[1]])));
