// Placeholder game catalog — swap art/links as games get real assets.
const GAMES = [
  { id:'vivicos-tennis', name:'Vivicos Tennis', img:'assets/img/logo_vivicos_tennis.png', bg:'linear-gradient(#4f22d6,#a27cff)', status:'dev' },
  { id:'gp-soccer', name:'GP Soccer', emoji:'⚽', bg:'linear-gradient(#3a8ef0,#7fcf4a)', status:'dev' },
  { id:'reroll-ragnarok', name:'Reroll Ragnarok', emoji:'🗡️', bg:'linear-gradient(#ff9a1f,#ff3d2e)', status:'dev' },
  { id:'vivicos-golf', name:'Vivicos Golf', emoji:'⛳', bg:'linear-gradient(#34cfd9,#7fcf4a)', status:'dev' },
  { id:'cabritinho', name:'Cabritinho', emoji:'🐐', bg:'linear-gradient(#ffd23f,#ff6fb5)', status:'dev' },
];
const I18N = {
  pt:{home:'Home',jogos:'Jogos',novidades:'Novidades',galeria:'Galeria',sobre:'Sobre',
    tag:'Jogos indies para todo mundo!',sub:'Nosso estúdio, nossos jogos, e muita diversão!',cta:'Conheça os jogos',
    nossos:'Nossos jogos',vertodos:'Ver todos',vertodas:'Ver todas',dev:'Em desenvolvimento',soon:'Novo jogo',soon2:'Em breve',
    follow:'Acompanhe nosso desenvolvimento',follow2:'Devlogs • Atualizações • Bastidores',ad1:'Seu anúncio',ad2:'Aqui!',
    n1:'Vivicos Tennis: novo sistema de saque com medidor de foco',n2:'Diário de Desenvolvimento #8: novas cartas e monstros!',
    comm:'Faça parte da comunidade!',discord:'Entrar no Discord',todos:'Todos os jogos',rights:'Todos os direitos reservados.'},
  en:{home:'Home',jogos:'Games',novidades:'News',galeria:'Gallery',sobre:'About',
    tag:'Indie games for everyone!',sub:'Our studio, our games, and lots of fun!',cta:'Discover our games',
    nossos:'Our games',vertodos:'See all',vertodas:'See all',dev:'In development',soon:'New game',soon2:'Coming soon',
    follow:'Follow our development',follow2:'Devlogs • Updates • Behind the scenes',ad1:'Your ad',ad2:'Here!',
    n1:'Vivicos Tennis: new serve system with a focus meter',n2:'Dev Diary #8: new cards and monsters!',
    comm:'Join the community!',discord:'Join Discord',todos:'All games',rights:'All rights reserved.'},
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
  const inner = g.img ? `<img src="${g.img}" alt="${g.name}">` : `<div class="ph">${g.emoji}</div><div class="t k">${g.name}</div>`;
  return `<div class="slide" style="background:${g.bg}">${inner}</div>`;
}
function cabinet(games, opts={}){
  const soon = opts.soon;
  const slides = soon
    ? `<div class="slide on"><div class="ph">❓</div><div class="t k" data-i="soon"></div><small class="k" style="opacity:.8;font-size:10cqw" data-i="soon2"></small></div>`
    : games.map(slideHTML).join('');
  return `<a class="arcade p-${opts.pose||'mid'}${soon?' soon':''}" href="${opts.href||'jogos.html'}"><div class="cab"></div><div class="screen">${slides}</div></a>`;
}
// Glitch swap: each non-soon screen cycles its slides.
function startRotation(root){
  root.querySelectorAll('.arcade:not(.soon) .screen').forEach((scr,idx)=>{
    const slides=[...scr.querySelectorAll('.slide')]; if(!slides.length) return;
    let i=0; slides[0].classList.add('on'); if(slides.length<2) return;
    setTimeout(()=>setInterval(()=>{
      scr.classList.add('glitch');
      setTimeout(()=>{ slides[i].classList.remove('on'); i=(i+1)%slides.length; slides[i].classList.add('on'); },120);
      setTimeout(()=>scr.classList.remove('glitch'),460);
    },4200), idx*1700);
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
  if(all){ all.innerHTML = GAMES.map(g=>cabinet([g])).join('') + cabinet([], {soon:true}); startRotation(all); }
  document.querySelector('.lang')?.addEventListener('click',()=>{ lang = lang==='pt'?'en':'pt'; try{localStorage.setItem('lang',lang)}catch(e){} applyLang(); });
  document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));
  applyLang();
});
