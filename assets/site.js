// Game catalog. fit: 'cover' fills the screen (art with its own background), 'contain' centres a cut-out logo.
const GAMES = [
  { id:'vivicos-tennis', name:'Vivicos Tennis', img:'assets/img/vivicos-tennis.webp', fit:'contain', bg:'linear-gradient(#4f22d6,#a27cff)' },
  { id:'gp-soccer', name:'GP Soccer', img:'assets/img/gpsoccer.webp', fit:'cover', bg:'#3f8a1f' },
  { id:'midgards-fate', name:"Ragnarok - Midgard's Fate", img:'assets/img/midgards-fate.webp', fit:'contain', bg:'radial-gradient(#3b2a7a,#140c33)' },
];
const I18N = {
  pt:{home:'Home',jogos:'Jogos',novidades:'Novidades',galeria:'Galeria',sobre:'Sobre',
    tag:'Jogos indies para todo mundo!',sub:'Nosso estúdio, nossos jogos, e muita diversão!',cta:'Conheça os jogos',
    nossos:'Nossos jogos',vertodos:'Ver todos',vertodas:'Ver todas',dev:'Em desenvolvimento',soon:'Novo jogo',soon2:'Em breve',
    follow:'Acompanhe nosso desenvolvimento',follow2:'Devlogs • Atualizações • Bastidores',ad1:'Seu anúncio',ad2:'Aqui!',
    n1:'Vivicos Tennis: novo sistema de saque com medidor de foco',n2:'Diário de Desenvolvimento #8: novas cartas e monstros!',
    comm:'Faça parte da comunidade!',discord:'Entrar no Discord',todos:'Todos os jogos',soonDots:'Em breve...',rights:'Todos os direitos reservados.',icons:'Ícones:',bio_jota:"Engenheiro de software que combina profundidade técnica, liderança e criatividade, com forte experiência em engenharia de software e desenvolvimento de produtos digitais. Sua trajetória demonstra capacidade de atuar tanto na construção de soluções tecnológicas quanto na liderança de equipes multidisciplinares, transitando entre arquitetura de software, desenvolvimento mobile e estratégias de eficiência e inovação. Além de sua experiência em desenvolvimento iOS e gestão de engenharia, apresenta uma forte veia empreendedora e criativa, com interesse por inteligência artificial, game design e criação de produtos próprios, unindo pensamento analítico, visão estratégica e capacidade de transformar ideias em projetos concretos.",bio_mathacas:"Designer que combina criatividade, tecnologia e expressão artística, com forte interesse pelo desenvolvimento de jogos digitais e game design. Sua trajetória demonstra capacidade de transformar ideias em experiências interativas, explorando mecânicas de gameplay, criação de personagens e gamificação. Além dos conhecimentos em desenvolvimento de jogos, apresenta uma veia artística que complementa seu lado técnico, unindo pensamento criativo, sensibilidade visual e interesse pela construção de experiências digitais."},
  en:{home:'Home',jogos:'Games',novidades:'News',galeria:'Gallery',sobre:'About',
    tag:'Indie games for everyone!',sub:'Our studio, our games, and lots of fun!',cta:'Discover our games',
    nossos:'Our games',vertodos:'See all',vertodas:'See all',dev:'In development',soon:'New game',soon2:'Coming soon',
    follow:'Follow our development',follow2:'Devlogs • Updates • Behind the scenes',ad1:'Your ad',ad2:'Here!',
    n1:'Vivicos Tennis: new serve system with a focus meter',n2:'Dev Diary #8: new cards and monsters!',
    comm:'Join the community!',discord:'Join Discord',todos:'All games',soonDots:'Coming soon...',rights:'All rights reserved.',icons:'Icons:',bio_jota:"Software engineer who blends technical depth, leadership and creativity, with strong experience in software engineering and digital product development. His path shows he can both build technology solutions and lead multidisciplinary teams, moving between software architecture, mobile development and efficiency and innovation strategies. Beyond iOS development and engineering management, he has a strong entrepreneurial and creative streak, with an interest in artificial intelligence, game design and building his own products, combining analytical thinking, strategic vision and the ability to turn ideas into real projects.",bio_mathacas:"Designer who blends creativity, technology and artistic expression, with a strong interest in digital game development and game design. His path shows he can turn ideas into interactive experiences, exploring gameplay mechanics, character creation and gamification. Alongside his game development knowledge, he has an artistic streak that complements his technical side, combining creative thinking, visual sensitivity and an interest in building digital experiences."},
};
let lang = 'pt';
try { lang = localStorage.getItem('lang') || (new URLSearchParams(location.search).get('lang')) || 'pt'; } catch(e){}
function applyLang(){
  document.documentElement.lang = lang==='pt'?'pt-BR':'en';
  document.querySelectorAll('[data-i]').forEach(el=>{ el.textContent = I18N[lang][el.dataset.i]; });
  document.querySelectorAll('.lang span').forEach(s=>s.classList.toggle('on', s.dataset.l===lang));
  window.FX && FX.refresh();
}
function slideHTML(g){
  return `<div class="slide fit-${g.fit}" style="background:${g.bg}"><img src="${g.img}" alt="${g.name}"></div>`;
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
  if(swap) setTimeout(swap,120);
  setTimeout(()=>scr.classList.remove('glitch'),460);
}
// Screens with several games swap them on a glitch; single-game screens glitch now and then for style.
function startRotation(root){
  root.querySelectorAll('.screen').forEach((scr,idx)=>{
    const slides=[...scr.querySelectorAll('.slide')]; if(!slides.length) return;
    let i=slides.findIndex(s=>s.classList.contains('on')); if(i<0){ i=0; slides[0].classList.add('on'); }
    if(slides.length>1){
      setTimeout(()=>setInterval(()=>glitch(scr,()=>{ slides[i].classList.remove('on'); i=(i+1)%slides.length; slides[i].classList.add('on'); }),4200), idx*1700);
    } else {
      const idle=()=>setTimeout(()=>{ glitch(scr); idle(); }, 2500+Math.random()*4000);
      setTimeout(idle, idx*600);
    }
  });
}
const ADS=['dola_cola_zero','teteu_burrito','max_max_max','bigolas_park'];
function rotate(scr,ms){
  const slides=[...scr.querySelectorAll('.slide')];let i=0;slides[0].classList.add('on');
  setInterval(()=>{scr.classList.add('glitch');setTimeout(()=>{slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on')},120);setTimeout(()=>scr.classList.remove('glitch'),460)},ms);
}
document.addEventListener('DOMContentLoaded',()=>{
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
});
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
