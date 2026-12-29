/* ---------- INSTALAR COMO APLICATIVO ---------- */
/* dentro do app Android, window.Casca é a ponte com o sistema (android/): compartilhar e copiar */
const RAIZ='./',casca=window.Casca||null,naTela=!!casca||matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,naWeb=!casca&&/^http/.test(location.protocol);let convite=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});
addEventListener('appinstalled',()=>{convite=null;diz('Instalado','A batata agora mora no seu aparelho.')});
if(naWeb&&'serviceWorker'in navigator)navigator.serviceWorker.register(RAIZ+'sw.js',{scope:RAIZ}).catch(()=>{});
/* o botão voltar do Android fecha uma coisa por vez; sem nada aberto, devolve false e o app vai para o fundo */
function voltar(){const d=$('dlg'),a=$('asc');if(d.open){d.close();return true}if(a.className){if(S.asc)return false;a.className='';return true}if(aba){abre('');return true}return false}
if(naTela)navigator.storage?.persist?.().catch(()=>{});
function instala(){if(convite){convite.prompt();convite=null;return}const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
  janela(`<h2>Instalar o jogo</h2>${ios?'<p>No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.</p><p class="ga">No iPhone, o aplicativo começa do zero. Copie seu código de backup antes e restaure lá dentro.</p>':'<p>Abra o menu do navegador e escolha Instalar aplicativo ou Adicionar à tela inicial.</p><p class="ga">Seu progresso continua o mesmo, e dá para jogar sem internet.</p>'}`,[...(ios?[['Copiar backup',()=>{setTimeout(telaCopiar);}]]:[]),['Entendi',null,'y']])}
