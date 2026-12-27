// News, newest first. Home shows the latest few; novidades.html lists all, grouped by game.
const NEWS = [
  { game:'Ludoteca', chip:'#7be08a', bg:'linear-gradient(#2f8f5b,#14502f)', img:'assets/img/ludoteca.png', key:'n3', date:'27 DEZ 2026', href:'https://github.com/jotacoutinho/ludoteca-releases/releases/tag/v0.1' },
  { game:'Vivicos Tennis', chip:'#ff6fb5', bg:'linear-gradient(#4f22d6,#a27cff)', icon:'🎾', key:'n1', date:'23 NOV 2026' },
  { game:"Midgard's Fate", chip:'#ffc93c', bg:'linear-gradient(#ff9a1f,#ff3d2e)', img:'assets/img/news/run-info.webp', key:'n2', date:'18 NOV 2026', href:'https://rerollragnarok.xyz/' },
];
function newsItem(n){
  const th = n.img ? '<img src="'+n.img+'" alt="">' : n.icon;
  const inner = '<div class="th" style="background:'+n.bg+'">'+th+'</div><div><span class="chip" style="background:'+n.chip+'">'+n.game+'</span><p>'+I18N[lang][n.key]+'</p><time>📅 '+newsDate(n)+'</time></div>';
  return n.href ? '<a class="item" href="'+n.href+'" target="_blank" rel="noopener">'+inner+'</a>' : '<div class="item">'+inner+'</div>';
}
// Dates are written in Portuguese; English swaps the month names that differ.
const EN_MONTH = { FEV:'FEB', ABR:'APR', MAI:'MAY', AGO:'AUG', SET:'SEP', OUT:'OCT', DEZ:'DEC' };
const newsDate = n => lang==='en' ? n.date.replace(/[A-Z]{3}/, m => EN_MONTH[m]||m) : n.date;
let newsPage = 0;
function renderNews(){
  const home = document.getElementById('news-home');
  if (home) home.innerHTML = NEWS.slice(0,3).map(newsItem).join('');
  const list = document.getElementById('news-list'); if (!list) return;
  const q = (document.getElementById('news-q').value||'').trim().toLowerCase();
  const hits = NEWS.filter(n => (n.game+' '+I18N[lang][n.key]+' '+newsDate(n)).toLowerCase().includes(q));
  const pages = Math.max(1, Math.ceil(hits.length/10)); newsPage = Math.min(newsPage, pages-1);
  const shown = hits.slice(newsPage*10, newsPage*10+10);
  const groups = {}; shown.forEach(n => (groups[n.game] = groups[n.game] || []).push(n));
  list.innerHTML = shown.length ? Object.keys(groups).map(g => '<section class="news-group"><h2 class="k">'+g+'</h2>'+groups[g].map(newsItem).join('')+'</section>').join('')
    : '<p class="news-none">'+I18N[lang].nada+'</p>';
  document.getElementById('news-pager').innerHTML = pages > 1 ? Array.from({length:pages},(_,i)=>'<button type="button" class="'+(i===newsPage?'on':'')+'" data-p="'+i+'">'+(i+1)+'</button>').join('') : '';
}
function initNews(){
  document.getElementById('news-q')?.addEventListener('input',()=>{ newsPage=0; renderNews(); });
  document.getElementById('news-pager')?.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ newsPage=+b.dataset.p; renderNews(); scrollTo({top:0,behavior:'smooth'}); } });
}
// Timers started by the current page; cleared when another page is swapped in.
const TIMERS=[];
const later=(f,ms)=>{const id=setTimeout(f,ms);TIMERS.push(['t',id]);return id;};
const every=(f,ms)=>{const id=setInterval(f,ms);TIMERS.push(['i',id]);return id;};
function clearTimers(){ TIMERS.splice(0).forEach(([k,id])=>k==='t'?clearTimeout(id):clearInterval(id)); }
// Game catalog. fit: 'cover' fills the screen (art with its own background), 'contain' centres a cut-out logo.
const GAMES = [
  { id:'vivicos-tennis', name:'Vivicos Tennis', img:'assets/img/vivicos-tennis.webp', fit:'contain', bg:'linear-gradient(#4f22d6,#a27cff)' },
  { id:'gp-soccer', name:'GP Soccer', img:'assets/img/gpsoccer.webp', fit:'cover', bg:'#3f8a1f', dl:'GPSoccer' },
  { id:'midgards-fate', name:"Ragnarok - Midgard's Fate", img:'assets/img/midgards-fate.webp', fit:'contain', bg:'radial-gradient(#3b2a7a,#140c33)', dl:'Midgards-Fate' },
  { id:'ludoteca', name:'Ludoteca', img:'assets/img/ludoteca.png', fit:'contain', bg:'radial-gradient(#3fae72,#14502f)', dl:{
    windows:'https://github.com/jotacoutinho/ludoteca-releases/releases/download/v0.1/Ludoteca-v0.1-windows.zip',
    macos:'https://github.com/jotacoutinho/ludoteca-releases/releases/download/v0.1/Ludoteca-v0.1-macos-intel-e-apple-silicon.zip' } },
];
const I18N = {
  pt:{home:'Home',jogos:'Jogos',novidades:'Novidades',galeria:'Galeria',sobre:'Sobre',
    tag:'Jogos indies para todo mundo!',sub:'Nosso estúdio, nossos jogos, e muita diversão!',cta:'Conheça os jogos',
    nossos:'Nossos jogos',vertodos:'Ver todos',vertodas:'Ver todas',dev:'Em desenvolvimento',soon:'Novo jogo',soon2:'Em breve',
    follow:'Acompanhe nosso desenvolvimento',follow2:'Devlogs • Atualizações • Bastidores',ad1:'Seu anúncio',ad2:'Aqui!',
    n1:'Novo sistema de saque com medidor de foco.',n2:'Acesse a wiki do jogo, importe seu save, e descubra estratégias!',n3:'Novo jogo simulador de jogos de tabuleiro. Jogue Catan 2.0 de 2 a 6 jogadores (humanos e bots).',busca:'Buscar novidades...',nada:'Nenhuma novidade encontrada.',
    comm:'Faça parte da comunidade!',discord:'Entrar no Discord',todos:'Todos os jogos',soonDots:'Em breve...',rights:'Todos os direitos reservados.',icons:'Ícones:',bio_jota:"Engenheiro de software que combina profundidade técnica, liderança e criatividade, com forte experiência em engenharia de software e desenvolvimento de produtos digitais. Sua trajetória demonstra capacidade de atuar tanto na construção de soluções tecnológicas quanto na liderança de equipes multidisciplinares, transitando entre arquitetura de software, desenvolvimento mobile e estratégias de eficiência e inovação. Além de sua experiência em desenvolvimento iOS e gestão de engenharia, apresenta uma forte veia empreendedora e criativa, com interesse por inteligência artificial, game design e criação de produtos próprios, unindo pensamento analítico, visão estratégica e capacidade de transformar ideias em projetos concretos.",bio_mathacas:"Designer que combina criatividade, tecnologia e expressão artística, com forte interesse pelo desenvolvimento de jogos digitais e game design. Sua trajetória demonstra capacidade de transformar ideias em experiências interativas, explorando mecânicas de gameplay, criação de personagens e gamificação. Além dos conhecimentos em desenvolvimento de jogos, apresenta uma veia artística que complementa seu lado técnico, unindo pensamento criativo, sensibilidade visual e interesse pela construção de experiências digitais."},
  en:{home:'Home',jogos:'Games',novidades:'News',galeria:'Gallery',sobre:'About',
    tag:'Indie games for everyone!',sub:'Our studio, our games, and lots of fun!',cta:'Discover our games',
    nossos:'Our games',vertodos:'See all',vertodas:'See all',dev:'In development',soon:'New game',soon2:'Coming soon',
    follow:'Follow our development',follow2:'Devlogs • Updates • Behind the scenes',ad1:'Your ad',ad2:'Here!',
    n1:'New serve system with a focus meter.',n2:'Check out the game wiki, import your save, and discover strategies!',n3:'New board game simulator. Play Catan 2.0 with 2 to 6 players (humans and bots).',busca:'Search news...',nada:'No news found.',
    comm:'Join the community!',discord:'Join Discord',todos:'All games',soonDots:'Coming soon...',rights:'All rights reserved.',icons:'Icons:',bio_jota:"Software engineer who blends technical depth, leadership and creativity, with strong experience in software engineering and digital product development. His path shows he can both build technology solutions and lead multidisciplinary teams, moving between software architecture, mobile development and efficiency and innovation strategies. Beyond iOS development and engineering management, he has a strong entrepreneurial and creative streak, with an interest in artificial intelligence, game design and building his own products, combining analytical thinking, strategic vision and the ability to turn ideas into real projects.",bio_mathacas:"Designer who blends creativity, technology and artistic expression, with a strong interest in digital game development and game design. His path shows he can turn ideas into interactive experiences, exploring gameplay mechanics, character creation and gamification. Alongside his game development knowledge, he has an artistic streak that complements his technical side, combining creative thinking, visual sensitivity and an interest in building digital experiences."},
};
let lang = 'pt';
try { lang = localStorage.getItem('lang') || (new URLSearchParams(location.search).get('lang')) || 'pt'; } catch(e){}
function applyLang(){
  document.documentElement.lang = lang==='pt'?'pt-BR':'en';
  document.querySelectorAll('[data-i]').forEach(el=>{ el.textContent = I18N[lang][el.dataset.i]; });
  document.querySelectorAll('[data-ph]').forEach(el=>{ el.placeholder = I18N[lang][el.dataset.ph]; });
  window.renderNews && renderNews();
  document.querySelectorAll('.lang span').forEach(s=>s.classList.toggle('on', s.dataset.l===lang));
  window.FX && FX.refresh();
}
function slideHTML(g){
  return `<div class="slide fit-${g.fit}" data-id="${g.id}" style="background:${g.bg}"><img src="${g.img}" alt="${g.name}"></div>`;
}
function cabinet(games, opts={}){
  const soon = opts.soon;
  const slides = soon
    ? (opts.qOnly ? '<div class="slide on"><div class="q k">?</div></div>'
       : `<div class="slide on"><div class="ph">❓</div><div class="t k" data-i="soon"></div><small class="k" style="opacity:.8;font-size:10cqw" data-i="soon2"></small></div>`)
    : games.map(slideHTML).join('');
  return `<a class="arcade p-${opts.pose||'mid'}${soon?' soon':''}" href="${opts.href||'jogos.html'}"><div class="cab"></div><div class="screen">${slides}</div></a>`;
}
// Games page tile: machine + name underneath.
function tile(g){
  return g ? `<div class="gitem">${cabinet([g])}<div class="gname k">${g.name}</div></div>`
           : `<div class="gitem">${cabinet([],{soon:true,qOnly:true})}<div class="gname k" data-i="soonDots"></div></div>`;
}
// One glitch burst on a screen; swap() runs mid-glitch when the game changes.
function glitch(scr, swap){
  scr.classList.add('glitch');
  if(swap) later(swap,120);
  later(()=>scr.classList.remove('glitch'),460);
}
// Screens with several games swap them on a glitch; single-game screens glitch now and then for style.
function startRotation(root){
  root.querySelectorAll('.screen').forEach((scr,idx)=>{
    const slides=[...scr.querySelectorAll('.slide')]; if(!slides.length) return;
    let i=slides.findIndex(s=>s.classList.contains('on')); if(i<0){ i=0; slides[0].classList.add('on'); }
    if(slides.length>1){
      later(()=>every(()=>glitch(scr,()=>{ slides[i].classList.remove('on'); i=(i+1)%slides.length; slides[i].classList.add('on'); }),4200), idx*1700);
    } else {
      const idle=()=>later(()=>{ glitch(scr); idle(); }, 2500+Math.random()*4000);
      later(idle, idx*600);
    }
  });
}
const ADS=['dola_cola_zero','teteu_burrito','max_max_max','bigolas_park'];
function rotate(scr,ms){
  const slides=[...scr.querySelectorAll('.slide')];let i=0;slides[0].classList.add('on');
  every(()=>{scr.classList.add('glitch');later(()=>{slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on')},120);later(()=>scr.classList.remove('glitch'),460)},ms);
}
function initPage(){
  newsPage=0; initNews();
  const ads=document.getElementById('ads');
  if(ads){ ads.innerHTML=ADS.map(a=>'<div class="slide"><img src="assets/img/ads/'+a+'.png" alt=""></div>').join(''); rotate(ads,3600); }
  const home=document.getElementById('arcades');
  if(home){
    // Always 3 machines: two rotate through the catalog, third is fixed "coming soon".
    const a=GAMES.filter((_,i)=>i%2===0), b=GAMES.filter((_,i)=>i%2===1);
    home.innerHTML = cabinet(a,{pose:'left'})+cabinet(b,{pose:'mid'})+cabinet([],{soon:true,pose:'right'});
    startRotation(home);
  }
  const all=document.getElementById('all-games');
  if(all){ all.innerHTML = GAMES.map(tile).join('') + tile(null); startRotation(all); }
  document.querySelector('.lang')?.addEventListener('click',()=>{ lang = lang==='pt'?'en':'pt'; try{localStorage.setItem('lang',lang)}catch(e){} applyLang(); });
  document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));
  applyLang();
  document.querySelectorAll('a.arcade').forEach(a=>{ syncArcade(a); new MutationObserver(()=>syncArcade(a)).observe(a.querySelector('.screen'),{subtree:true,attributeFilter:['class']}); });
}
document.addEventListener('DOMContentLoaded',initPage);
// Discord: on desktop try the installed app first (discord:// deep link); if the page is still
// in front after a moment (no app / the visitor declined), open the web invite instead.
// Phones already hand discord.gg links to the app, so they keep the normal link.
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="https://discord.gg/"]');
  if (!a || matchMedia('(pointer: coarse)').matches || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const code = a.href.split('/').pop();
  let left = false;
  const gone = () => { left = true; };
  addEventListener('blur', gone, { once: true });
  document.addEventListener('visibilitychange', gone, { once: true });
  location.href = 'discord://-/invite/' + code;
  setTimeout(() => {
    removeEventListener('blur', gone); document.removeEventListener('visibilitychange', gone);
    if (!left) location.href = a.href; // same tab: a delayed window.open would be popup-blocked
  }, 1500);
});
// Arcade click: if the game on screen has a desktop build, download the one for this OS
// (GitHub release 'builds'); otherwise (phones, games without a build) follow the normal link.
const DL_BASE='https://github.com/GPC-Guild/GPC-Guild.github.io/releases/download/builds/';
function buildOS(){
  const p=((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||navigator.userAgent).toLowerCase();
  if(/android|iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase())||matchMedia('(pointer: coarse)').matches&&!/win|mac/.test(p)) return null;
  return /mac/.test(p)?'macos':/win/.test(p)?'windows':null;
}
// Each machine's href always matches the game on its screen, so a click is a plain link download.
function syncArcade(a){
  const id=a.querySelector('.slide.on')?.dataset.id, g=GAMES.find(x=>x.id===id), os=buildOS();
  if(!a.dataset.page) a.dataset.page=a.getAttribute('href');
  if(g&&g.dl&&os){ a.href=typeof g.dl==='string'?DL_BASE+g.dl+'-'+os+'.zip':g.dl[os]; a.setAttribute('download',''); a.title=g.name+' ('+(os==='macos'?'macOS':'Windows')+')'; }
  else { a.href=a.dataset.page; a.removeAttribute('download'); a.removeAttribute('title'); }
}
// In-site navigation swaps the page body instead of reloading, so the background music never restarts.
const PAGES=/^(index|jogos|novidades|sobre).html$/;
async function go(url, push){
  try{
    const res=await fetch(url.pathname.endsWith('/')?url.pathname+'index.html':url.href); if(!res.ok) throw 0;
    const doc=new DOMParser().parseFromString(await res.text(),'text/html');
    doc.querySelectorAll('script').forEach(s=>s.remove());
    clearTimers();
    document.title=doc.title; document.body.innerHTML=doc.body.innerHTML;
    if(push) history.pushState({},'',url.href);
    initPage(); window.FX&&FX.scan(); window.GPC_BGM_MOUNT&&GPC_BGM_MOUNT();
    if(url.hash){ document.querySelector(url.hash)?.scrollIntoView(); } else scrollTo(0,0);
  }catch(e){ location.href=url.href; }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||a.target||a.hasAttribute('download')||e.ctrlKey||e.metaKey||e.shiftKey||e.button) return;
  const url=new URL(a.href,location.href), file=url.pathname.split('/').pop()||'index.html';
  if(url.origin!==location.origin||!PAGES.test(file)) return;
  if(file===(location.pathname.split('/').pop()||'index.html')&&url.hash) return; // same-page anchor
  e.preventDefault(); go(url,true);
});
addEventListener('popstate',()=>go(new URL(location.href),false));
