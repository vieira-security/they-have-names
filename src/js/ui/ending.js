/* ---------- FINAL: a câmera se afasta até o universo virar uma batata ---------- */
let fimT=0;
function final(){save();toca('era');abre('');const o=$('fim');o.innerHTML='<canvas></canvas><p id="ft"></p><div id="fb"></div>';o.className='on';const c=o.firstChild,x=c.getContext('2d'),B=grande(7,2,0),id=++fimT,FR=[[.4,'Você olha para as estrelas.'],[4,'As estrelas têm casca.'],[7.5,'O universo inteiro sempre foi uma batata.'],[11.5,'Você só era a parte dela que clicava.']];
  let t0=performance.now(),fr='',acabou=0;const DUR=11.5;
  const qd=ms=>{if(id!==fimT||!o.className)return;requestAnimationFrame(qd);const t=(ms-t0)/1000,w=o.clientWidth,h=o.clientHeight;if(c.width!==Math.round(w*DP)||c.height!==Math.round(h*DP)){c.width=Math.round(w*DP);c.height=Math.round(h*DP)}
    x.setTransform(DP,0,0,DP,0,0);x.imageSmoothingEnabled=false;x.fillStyle='#07060f';x.fillRect(0,0,w,h);
    const k=Math.min(1,t/DUR),g=1-(1-k)**2.2,fimZ=Math.min(w/110,h/190),z=Math.exp(Math.log(fimZ*46)*(1-g)+Math.log(fimZ)*g);
    for(let i=0;i<90;i++){const r=ha(i+7)*1.1+.25,a=ha(i+60)*6.283+t*.01,q=Math.max(w,h)*.75*r;x.fillStyle=i%5?'#ffffff':'#c9b4ff';x.globalAlpha=Math.max(0,(g-.55)/.45)*(.35+.65*Math.abs(Math.sin(t*1.4+i)));const p=i%4?2:3;x.fillRect(w/2+Math.cos(a)*q,h*.42+Math.sin(a)*q,p,p)}x.globalAlpha=1;
    const by0=k>=1?Math.sin((t-DUR)*1.3)*6:0;x.save();x.translate(w/2,h*.42+by0);x.scale(z,z);x.drawImage(B,-40,-47);x.restore();
    let f1='';for(const[a,b]of FR)if(t>=a)f1=b;if(f1!==fr){fr=f1;const p=$('ft');p.textContent=f1;p.className='';void p.offsetWidth;p.className='ap'}
    if(k>=1&&!acabou){acabou=1;const m=Math.max(1,Math.round(S.t/60));$('fb').innerHTML=`<dl><dt>Fazenda</dt><dd>${esc(S.nome)}</dd><dt>Esta vida durou</dt><dd>${m>=60?Math.floor(m/60)+' h ':''}${m%60} min</dd><dt>Batatas colhidas</dt><dd>${f(S.run)}</dd><dt>Toques</dt><dd>${F(S.clk)}</dd><dt>Greves</dt><dd>${S.greves}</dd></dl><div class="row"><button class="b" data-f="0">Continuar</button><button class="b" data-f="1">Replantar</button></div><button class="b y" data-f="2">Postar meu resultado</button>`;$('fb').className='ap';toca('ach')}};
  if(calm)t0-=DUR*1000;requestAnimationFrame(qd);
  o.onclick=e=>{const b=e.target.closest('[data-f]');if(b){o.className='';o.innerHTML='';if(b.dataset.f==='1')telaReplantar();if(b.dataset.f==='2')telaCartao()}else if(!acabou&&performance.now()-t0>800)t0=Math.min(t0,performance.now()-DUR*1000)}}
