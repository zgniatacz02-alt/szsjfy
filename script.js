

/* --------- 1. $ / $$ helper --------- */
const $ = (sel, ctx=document)=>ctx.querySelector(sel);
const $$ = (sel, ctx=document)=>Array.from(ctx.querySelectorAll(sel));

/* --------- 2. Ustawienie roku w stopce --------- */
document.addEventListener('DOMContentLoaded', () => {
  const y = new Date().getFullYear();
  ['year','year-2','year-3'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });
});

/* --------- 3. Tryb ciemny/jasny --------- */
const THEME_KEY='feniek_theme';
function applyTheme(theme){
  if(theme==='dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  $$('#theme-toggle,#theme-toggle-2,#theme-toggle-3').forEach(btn=>{
    if(btn){ btn.setAttribute('aria-pressed', theme==='dark'?'true':'false'); btn.textContent = theme==='dark'?'☀️':'🌙'; }
  });
}
function initTheme(){
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved||'light');
  $$('#theme-toggle,#theme-toggle-2,#theme-toggle-3').forEach(btn=>{
    btn?.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light';
      const next = current==='dark'?'light':'dark';
      localStorage.setItem(THEME_KEY,next);
      applyTheme(next);
    });
  });
}
initTheme();

/* --------- 4. Mobile menu toggle --------- */
const menuToggle = $('#menu-toggle');
const mobileMenu = $('#mobile-menu');
if(menuToggle){
  menuToggle.addEventListener('click', ()=>{
    const expanded = menuToggle.getAttribute('aria-expanded')==='true';
    menuToggle.setAttribute('aria-expanded', (!expanded).toString());
    if(mobileMenu) mobileMenu.hidden = expanded;
  });
}

/* --------- 5. Licznik odwiedzin --------- */
const VISITS_KEY='feniek_visits';
function updateVisitsUI(count){
  ['visits','visits-2','visits-3'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = `Odwiedziny: ${count}`;
  });
}
document.addEventListener('DOMContentLoaded', ()=>{
  let prev=parseInt(localStorage.getItem(VISITS_KEY)||'0',10)||0;
  const newCount=isNaN(prev)?1:prev+1;
  localStorage.setItem(VISITS_KEY,String(newCount));
  updateVisitsUI(newCount);
});

/* --------- 6. Typing effect (nagłówek) --------- */
function typeEffect(el,text,speed=45){
  el.textContent='';
  let i=0;
  const tick=()=>{ if(i<=text.length){ el.textContent=text.slice(0,i); i++; setTimeout(tick,speed+Math.random()*20); } };
  tick();
}
document.addEventListener('DOMContentLoaded', ()=>{
  const t=$('.typing');
  if(t) typeEffect(t,t.dataset.text||t.textContent);
});

/* --------- 7. Reveal on scroll --------- */
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('visible'); });
},{threshold:0.12});
document.addEventListener('DOMContentLoaded',()=>$$('.reveal').forEach(el=>observer.observe(el)));

/* --------- 8. Copy example button --------- */
const copyBtn=$('#copy-example');
if(copyBtn){
  copyBtn.addEventListener('click',()=>{
    const code=`// Przykład kopiowania
function copyToClipboard(text){ navigator.clipboard?.writeText(text).then(()=>alert('Skopiowano!')); }`;
    navigator.clipboard?.writeText(code).then(()=>{
      copyBtn.textContent='Skopiowano!';
      setTimeout(()=>copyBtn.textContent='Kopiuj przykład',1400);
    });
  });
}

/* --------- 9. Copy buttons na nauka.html --------- */
document.addEventListener('click', (e)=>{
  const btn=e.target.closest('.copy-btn');
  if(!btn) return;
  const payload=btn.dataset.copy||'';
  if(!navigator.clipboard){ alert('Brak API kopii'); return; }
  navigator.clipboard.writeText(payload).then(()=>{
    btn.textContent='Skopiowano!';
    setTimeout(()=>btn.textContent='Kopiuj',1200);
  });
});

/* --------- 10. Kontakt: walidacja i symulacja --------- */
const contactForm=$('#contactForm');
if(contactForm){
  contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=$('#name').value.trim();
    const email=$('#email').value.trim();
    const msg=$('#message').value.trim();
    const status=$('#form-status');
    if(!name||!email||!msg){ status.textContent='Uzupełnij pola'; status.style.color='crimson'; return; }
    const mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!mailRe.test(email)){ status.textContent='Błędny email'; status.style.color='crimson'; return; }
    status.textContent='Wysyłam...'; status.style.color='var(--muted)';
    setTimeout(()=>{ status.textContent='Wysłano (symulacja)'; status.style.color='green'; contactForm.reset(); },900);
  });
}

/* --------- 11. Focus outline accessibility --------- */
document.addEventListener('keyup',(e)=>{ if(e.key==='Tab') document.body.classList.add('user-is-tabbing'); });

/* --------- 12. Fallback error handling --------- */
window.addEventListener('error',(ev)=>console.error('Błąd skryptu:',ev.message));

/* --------- 13. Smooth scroll to section --------- */
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const tgt=document.querySelector(a.getAttribute('href'));
    if(tgt){ e.preventDefault(); tgt.scrollIntoView({behavior:'smooth'}); }
  });
});

/* --------- 14. Back to top button --------- */
const backBtn=document.createElement('button');
backBtn.textContent='⬆';
backBtn.className='btn small back-top';
backBtn.style.position='fixed'; backBtn.style.bottom='24px'; backBtn.style.right='24px'; backBtn.style.display='none';
document.body.appendChild(backBtn);
backBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
window.addEventListener('scroll',()=>{ backBtn.style.display=(window.scrollY>400)?'block':'none'; });

/* --------- 15. Animacja hover kart --------- */
$$('.card').forEach(c=>{ c.addEventListener('mouseenter',()=>c.style.transform='translateY(-6px) scale(1.01)'); c.addEventListener('mouseleave',()=>c.style.transform=''); });

/* --------- 16. tryb jasny ciemny --------- */
function toggleTheme(buttonId) {
  const btn = document.getElementById(buttonId);
  if(!btn) return;

  // Wczytaj obecny tryb z localStorage
  let theme = localStorage.getItem('feniek_theme') || 'light';

  // Ustaw aktualny wygląd przy starcie
  if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');

  // Zmieniamy przycisk ikoną
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-pressed', theme === 'dark');

  // Obsługa kliknięcia
  btn.addEventListener('click', () => {
    theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('feniek_theme', theme);
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', theme === 'dark');
  });
}

// Wywołanie funkcji dla przycisku w nagłówku (przykład id="theme-toggle")
document.addEventListener('DOMContentLoaded', () => toggleTheme('theme-toggle'));


/* --------- 17. Tooltipy dla przycisków --------- */
$$('button[title]').forEach(btn=>{
  btn.addEventListener('mouseenter',()=>{ const tip=document.createElement('div'); tip.className='tooltip'; tip.textContent=btn.title; document.body.appendChild(tip); const r=btn.getBoundingClientRect(); tip.style.position='fixed'; tip.style.top=`${r.top-24}px`; tip.style.left=`${r.left}px`; setTimeout(()=>tip.remove(),1200); });
});

/* --------- 18. Kontrast tekstu dynamiczny --------- */
function contrastColor(hex){ const c=parseInt(hex.replace('#',''),16),r=(c>>16)&255,g=(c>>8)&255,b=c&255; return (r*0.299+g*0.587+b*0.114)>186?'#000':'#fff'; }

/* --------- 19. Countdown timer demo --------- */
function countdown(id,sec){ const el=$(`#${id}`); if(!el) return; let t=sec; const tick=setInterval(()=>{ el.textContent=`Koniec za ${t}s`; t--; if(t<0) clearInterval(tick); },1000); }
document.addEventListener('DOMContentLoaded',()=>{ if($('#countdown')) countdown('countdown',15); });

/* --------- 20. Random quote generator --------- */
const quotes=['Ucz się HTML codziennie','CSS to magia','JS daje życie stronom','Koduj, testuj, poprawiaj'];
function randomQuote(){ const el=$('#quote'); if(el) el.textContent=quotes[Math.floor(Math.random()*quotes.length)]; }
document.addEventListener('DOMContentLoaded',()=>randomQuote());

/* --------- 21. Accordion FAQ --------- */
$$('.accordion .title').forEach(t=>{
  t.addEventListener('click',()=>{ const content=t.nextElementSibling; content.style.display=(content.style.display==='block')?'none':'block'; });
});

/* --------- 22. Simple tabs --------- */
$$('.tabs .tab-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const parent=btn.closest('.tabs');
    $$('.tab-btn',parent).forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    $$('.tab-content',parent).forEach(c=>c.style.display='none');
    const tgt=parent.querySelector(btn.dataset.target);
    if(tgt) tgt.style.display='block';
  });
});

/* --------- 23. Image hover zoom --------- */
$$('img.zoom').forEach(img=>{
  img.addEventListener('mouseenter',()=>img.style.transform='scale(1.08)');
  img.addEventListener('mouseleave',()=>img.style.transform='scale(1)');
});


/* --------- 24. Konfiguracja animacji wstępnej --------- */
document.addEventListener('DOMContentLoaded',()=>document.body.style.opacity='0');
window.addEventListener('load',()=>{ document.body.style.transition='opacity 0.8s'; document.body.style.opacity='1'; });
