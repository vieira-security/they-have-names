/* ---------- PRIMEIROS SUSTOS: antes da Era 3, uma vez só ---------- */
let susto=0,perto=0,chega=0;
function sustos(d){susto=Math.max(0,susto-d);perto+=((chega?1:0)-perto)*Math.min(1,d*(chega?.5:14));if(S.sus>2||S.era>1)return;
  if(!S.sus&&S.clk>=22){S.sus=1;susto=.9;toca('bate');diz('','Ela se mexeu? Não. Foi o vento. Batata não se mexe.');falou=0}
  else if(S.sus===1&&S.clk>=40&&ocioso>6&&!aba){S.sus=2;chega=1;diz('','Ela estava mais longe antes, não estava?');falou=0}
  else if(S.sus===2&&ocioso<.3){S.sus=3;chega=0;diz('','Esquece. É a perspectiva.');falou=0}}

