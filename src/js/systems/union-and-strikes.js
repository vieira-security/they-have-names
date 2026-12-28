/* ---------- SINDICATO, PRESIDENTE E GREVE ---------- */
/* opção: [texto, custo em segundos de renda, efeito, manchete] */
const SIN=[
['Queremos pausa para tomar sol. Só um pouquinho. Todas juntas.',[['Pode ir',0,()=>{feliz(18);efeito('Banho de sol',.8,60)},'Batatas voltam do sol levemente assadas.'],['Sol é na lavoura',0,()=>feliz(-14),'Patrão nega sol. Batatas negam bom dia.']]],
['Purê é luto. Pedimos um minuto de silêncio.',[['Em pé, todos',0,()=>{feliz(15);efeito('Silêncio',.5,30)},'Minuto de silêncio dura trinta segundos. Ninguém corrige.'],['Depois do turno',0,()=>feliz(-12),'Homenagem ao purê é adiada. De novo.']]],
['Reivindicamos aumento: de zero para alguma coisa.',[['Dar aumento',40,()=>feliz(22),'Batatas recebem salário e perguntam o que é dinheiro.'],['Dar adubo',15,()=>feliz(8),'Vale-adubo é aceito com desconfiança.'],['Negar',0,()=>feliz(-16),'Reunião salarial termina em casca.']]],
['A máquina de café serve amido quente. É ofensivo.',[['Trocar a máquina',25,()=>feliz(14),'Nova máquina serve café. Batatas não têm boca. Adoraram.'],['É cultural',0,()=>feliz(-9),'Café segue sendo parente.']]],
['Queremos trabalhar ouvindo pagode.',[['Liga o som',0,()=>{feliz(10);efeito('Pagode',1.25,90)},'Produção cresce no compasso do cavaquinho.'],['Silêncio produtivo',0,()=>feliz(-10),'Batatas batucam em protesto. Ficou bom.']]],
['O trator olhou torto para uma companheira.',[['Afastar o trator',0,()=>{feliz(13);efeito('Trator afastado',.88,90)},'Trator afirma: "é o meu farol, ele é assim".'],['Defender o trator',0,()=>feliz(-11),'Trator é visto rindo. Tratores não riem.']]],
['Festa da firma. Com bolo. Sem ser de batata.',[['Festão',60,()=>feliz(28),'Festa da firma termina às seis. Da manhã. De quinta.'],['Pizza',18,()=>feliz(-4),'Pizza era de batata. Clima péssimo.'],['Sem festa',0,()=>feliz(-12),'Funcionárias dançam mesmo assim, com ódio.']]]];
const PRE=[
['Imposto sobre batata frita. O que acha, conselheiro?',[['Taxar',0,()=>{add(segs(90));feliz(-13)},'Governo taxa a fritura. Óleo sobe a rampa em protesto.'],['Isentar',0,()=>feliz(12),'Fritura isenta. O povo chora, oleoso.']]],
['O Reino da Mandioca nos chamou de "acompanhamento".',[['Duelo de receitas',0,()=>{if(R()<.55){efeito('Vitória',2,90);feliz(8)}else{efeito('Derrota',.7,60);feliz(-8)}},'Duelo com a Mandioca termina em caldo.'],['Churrasco diplomático',40,()=>feliz(18),'Paz: Batata e Mandioca dividem a mesma churrasqueira.']]],
['Quero uma estátua minha. Trinta metros. De purê.',[['Purê',30,()=>{feliz(-6);efeito('Orgulho',1.4,120)},'Estátua de purê é inaugurada e escorre.'],['Bronze',80,()=>feliz(20),'Estátua de bronze já é a mais inteligente do governo.'],['Melhor não',0,()=>feliz(-5),'Presidente posa parado na praça, de graça.']]],
['Feriado nacional de três dias. Motivo: eu.',[['Decretar',0,()=>{feliz(22);efeito('Feriado',.7,60)},'Feriadão: país inteiro fica deitado na terra.'],['Trabalhar em dobro',0,()=>{feliz(-12);efeito('Mutirão',1.3,60)},'Governo troca feriado por mutirão. Ninguém bate palma.']]],
['Vamos mudar a capital para debaixo da terra?',[['Cavar',20,()=>efeito('Capital nova',1.35,120),'Nova capital: sem janelas, sem trânsito, sem sol.'],['Ficar em cima',0,()=>feliz(6),'Capital fica. Toupeiras lamentam.']]],
['Eleição: voto secreto ou gritado?',[['Secreto',0,()=>feliz(12),'Voto secreto: só a terra sabe.'],['Gritado',0,()=>{feliz(-5);efeito('Gritaria',1.25,90)},'Voto gritado elege quem tem mais pulmão. Batatas não têm.']]],
['A batata-doce quer um ministério.',[['Dar a Cultura',0,()=>{add(segs(60));feliz(-9)},'Batata-doce assume a Cultura e pinta tudo de roxo.'],['Só um cargo',0,()=>feliz(7),'Batata-doce vira secretária. Está adorando.']]]];
const GRE=['Exigimos folga aos domingos e o fim do purê!','Nem frita, nem assada, nem calada!','Chega de olho gordo! Os olhos são nossos!','Se a batata assa, quem apaga o forno?'];
let D=null,chamaG=0;
function decide(d){D=d;d.s=d.s||70;d.ab=Date.now();$('dec').innerHTML=`<header>${d.i}<h2>${d.t}</h2></header><p>"${d.x}"</p>${d.e?`<p class="e">${d.e}</p>`:''}<div class="row">${d.o.map((o,i)=>`<button class="b ${i?'':'y'}" data-o="${i}">${o[0]}${o[1]?'<br>'+f(o[4]=segs(o[1])*acordo())+' batatas':''}</button>`).join('')}</div>`;cls($('dec'),'on',1);toca('aviso')}
function fechaDec(g){if(D&&(!g||D.g||g===1)){D=null;cls($('dec'),'on',0)}}
$('dec').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||!D||Date.now()-D.ab<450)return;responde(+b.dataset.o)};
function responde(i){const d=D,o=d.o[i],c=o[1]?o[4]:0;if(S.b<c){toca('nao');return}S.b-=c;if(!d.g)S.dc++;D=null;cls($('dec'),'on',0);o[2]();if(o[3]){manchete(o[3]);diz('Plantão',o[3])}toca('ok');if(S.gre&&S.hap>=40)fimGreve();build();save()}
function greve(){fechaDec();decide({g:1,s:1e9,i:MI24.sind,t:'Greve geral das batatas',x:pick(GRE),e:`Produção: -${pg()}% até resolver`,o:[['Ceder',45,()=>feliz(45),'Acordo fechado. Batatas voltam, purê sob análise.'],['Ignorar',0,()=>{S.ig++;feliz(-3);proxD=100},'Dono ignora greve. Plaquinhas aumentam de tamanho.']]});diz('Greve','Eu avisei. Não com essas palavras, mas avisei.')}
function novaDecisao(){if(S.gre){greve();return}const p=S.era>=5&&R()<.55,x=pick(p?PRE:SIN);decide({i:p?MI24.pres:MI24.sind,t:p?'Presidente Batata':'Sindicato das Batatas',x:x[0],o:x[1].map(a=>[...a])})}
function decRelogio(d){if(!D)return;D.s-=d;document.querySelectorAll('#dec [data-o]').forEach((b,i)=>{const o=D.o[i];b.disabled=!!(o[1]&&S.b<o[4])});if(D.s<0)responde(D.o.length-1)}

