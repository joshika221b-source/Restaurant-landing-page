document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 500);
  });

  /* ---------- SCROLL PROGRESS + HEADER STATE ---------- */
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const backTop = document.getElementById('back-to-top');
  function onScroll(){
    const st = document.documentElement.scrollTop || document.body.scrollTop;
    const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progress.style.width = (h>0 ? (st/h)*100 : 0) + '%';
    header.classList.toggle('header-scrolled', st > 60);
    backTop.classList.toggle('show', st > 500);
  }
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open'); mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  /* ---------- SMOOTH SCROLL FOR ANCHORS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if(id.length > 1 && document.querySelector(id)){
        e.preventDefault();
        document.querySelector(id).scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  /* ---------- BUTTON RIPPLE ---------- */
  document.querySelectorAll('[data-ripple]').forEach(btn => {
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size/2) + 'px';
      circle.style.top = (e.clientY - rect.top - size/2) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
  revealEls.forEach(el => io.observe(el));

  /* ---------- COUNTERS ---------- */
  const counters = document.querySelectorAll('.counted');
  const cIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1600; let start = null;
      function step(ts){
        if(!start) start = ts;
        const p = Math.min((ts-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        el.textContent = Math.floor(eased*target).toLocaleString() + suffix;
        if(p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      cIo.unobserve(el);
    });
  }, {threshold:0.6});
  counters.forEach(c => cIo.observe(c));

  /* ---------- ILLUSTRATED ICON LIBRARY (self-contained, no network) ---------- */
  function iconWrap(bg, inner){
    return `<svg viewBox="0 0 200 200" fill="none" preserveAspectRatio="xMidYMid slice" role="img" style="width:100%;height:100%;">
      <rect width="200" height="200" fill="${bg}"/>
      <rect width="200" height="200" fill="url(#dots-${bg.replace('#','')})" opacity="0.5"/>
      <defs><pattern id="dots-${bg.replace('#','')}" width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="1.4" fill="#D9A62E" opacity="0.4"/><circle cx="17" cy="17" r="1.4" fill="#E0C378" opacity="0.32"/>
      </pattern></defs>
      ${inner}
    </svg>`;
  }
  const ICONS = {
    kaapi: iconWrap('#4A3320', `<g transform="translate(10 -2) scale(.56)"><defs>
  <linearGradient id="steelG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7B8086"/><stop offset=".3" stop-color="#E9ECEF"/><stop offset=".6" stop-color="#B3B9BF"/><stop offset="1" stop-color="#6F747A"/></linearGradient>
  <linearGradient id="steelD" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#6F747A"/><stop offset=".35" stop-color="#D5D9DD"/><stop offset=".7" stop-color="#9AA0A6"/><stop offset="1" stop-color="#686D73"/></linearGradient>
</defs>
<path d="M126 70c-8 12 8 16 0 28s8 16 0 28" stroke="#F0DFB8" stroke-width="2.6" opacity=".7" stroke-linecap="round" fill="none"/>
<path d="M160 56c-8 12 8 16 0 28s8 16 0 28" stroke="#F0DFB8" stroke-width="2.6" opacity=".7" stroke-linecap="round" fill="none"/>
<path d="M194 70c-8 12 8 16 0 28s8 16 0 28" stroke="#F0DFB8" stroke-width="2.6" opacity=".7" stroke-linecap="round" fill="none"/>
<path d="M48 288c4 34 40 52 80 54h64c40-2 76-20 80-54z" fill="url(#steelD)"/>
<ellipse cx="160" cy="288" rx="112" ry="24" fill="#B9BEC4"/>
<ellipse cx="160" cy="286" rx="98" ry="18" fill="#3A3D41"/>
<path d="M112 168l6 134q42 14 84 0l6-134z" fill="url(#steelG)"/>
<ellipse cx="160" cy="168" rx="48" ry="10" fill="#D4D8DC"/>
<ellipse cx="160" cy="168" rx="43" ry="7.5" fill="#9A6532"/>
<ellipse cx="160" cy="167" rx="38" ry="5.5" fill="#E6CFA2"/>
<circle cx="146" cy="166" r="2.2" fill="#FBF3E2"/><circle cx="162" cy="168" r="2.6" fill="#FBF3E2"/><circle cx="176" cy="166" r="2" fill="#FBF3E2"/>
<path d="M124 190v96" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>
<path d="M112 176l2 10h92l2-10" fill="none" stroke="#7B8086" stroke-width="1.5" opacity=".6"/>
<path d="M48 288q112 52 224 0" fill="none" stroke="#E2E5E8" stroke-width="5" stroke-linecap="round"/>
<path d="M60 292q100 40 200 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/></g>`),
    chukku: iconWrap('#4A3320', `
      <path d="M88 70c-6 9 6 12 0 21s6 12 0 21" stroke="#E0C378" stroke-width="2.2" opacity="0.8" stroke-linecap="round"/>
      <path d="M112 66c-6 9 6 12 0 21s6 12 0 21" stroke="#E0C378" stroke-width="2.2" opacity="0.8" stroke-linecap="round"/>
      <path d="M70 128h60v14a30 30 0 01-30 30v0a30 30 0 01-30-30v-14z" fill="#2B1B14" stroke="#E0C378" stroke-width="2.2"/>
      <path d="M130 134h9a11 11 0 010 22h-9" stroke="#E0C378" stroke-width="2.2"/>
      <path d="M128 150c-4-10-16-12-16-24 6 2 10 8 12 14 4-6 2-14-2-18 10 2 14 16 6 28z" fill="#B5622F" opacity="0.85"/>`),
    iced: iconWrap('#4A3320', `
      <path d="M78 60h44l-8 108a8 8 0 01-8 7h-12a8 8 0 01-8-7l-8-108z" fill="#3D2817" stroke="#E0C378" stroke-width="2.2"/>
      <path d="M78 60h44l-3 15h-38l-3-15z" fill="#7A4A28"/>
      <rect x="85" y="88" width="14" height="10" rx="2" fill="#E0C378" opacity="0.55" transform="rotate(-8 92 93)"/>
      <rect x="103" y="100" width="14" height="10" rx="2" fill="#E0C378" opacity="0.55" transform="rotate(10 110 105)"/>
      <rect x="88" y="118" width="14" height="10" rx="2" fill="#E0C378" opacity="0.55" transform="rotate(-6 95 123)"/>
      <path d="M96 46c5 10-7 11-3 21" stroke="#E0C378" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <circle cx="96" cy="42" r="3.5" fill="#7A2331"/>
      <rect x="112" y="40" width="3.4" height="42" rx="1.7" fill="#E0C378"/>`),
    milkshake: iconWrap('#4A3320', `
      <path d="M74 52h52l-9 118a8 8 0 01-8 7h-18a8 8 0 01-8-7l-9-118z" fill="#3D2817" stroke="#E0C378" stroke-width="2.2"/>
      <path d="M74 52h52l-3 16h-46l-3-16z" fill="#7A4A28"/>
      <path d="M84 96c19 6 19-6 38 0s19-6 38 0" stroke="#E0C378" stroke-width="1.8" opacity="0.55" fill="none"/>
      <path d="M84 130c19 6 19-6 38 0s19-6 38 0" stroke="#E0C378" stroke-width="1.8" opacity="0.4" fill="none"/>
      <path d="M92 40c6 12-9 13-4 25" stroke="#E0C378" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="92" cy="34" r="5" fill="#7A2331"/>
      <rect x="112" y="32" width="4" height="46" rx="2" fill="#E0C378"/>`),
    sakkarai: iconWrap('#4A3320', `
      <path d="M62 66c-6 9 6 12 0 21s6 12 0 21" stroke="#E0C378" stroke-width="2.2" opacity="0.8" stroke-linecap="round"/>
      <path d="M78 112h50v13a25 25 0 01-25 25v0a25 25 0 01-25-25v-13z" fill="#2B1B14" stroke="#E0C378" stroke-width="2.2"/>
      <path d="M128 118h8a9 9 0 010 18h-8" stroke="#E0C378" stroke-width="2.2"/>
      <rect x="122" y="128" width="30" height="26" rx="3" fill="#94491F" stroke="#D9A62E" stroke-width="2" transform="rotate(8 137 141)"/>
      <path d="M126 134l24 14M150 134l-24 14" stroke="#D9A62E" stroke-width="1.4" opacity="0.6"/>`),
    dosa: iconWrap('#4A3320', `
      <ellipse cx="100" cy="128" rx="66" ry="42" fill="#241610" stroke="#E0C378" stroke-width="2.4"/>
      <ellipse cx="100" cy="124" rx="56" ry="34" fill="#C89B3C"/>
      <path d="M48 124c18-18 40-26 100-2" stroke="#94491F" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.55"/>
      <path d="M54 138c20-16 44-22 92 4" stroke="#94491F" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.4"/>
      <circle cx="76" cy="104" r="2.6" fill="#E0C378" opacity="0.9"/>
      <circle cx="100" cy="98" r="2.6" fill="#E0C378" opacity="0.9"/>
      <circle cx="124" cy="104" r="2.6" fill="#E0C378" opacity="0.9"/>`),
    idli: iconWrap('#4A3320', `
      <ellipse cx="100" cy="150" rx="70" ry="16" fill="#241610" stroke="#E0C378" stroke-width="2"/>
      <ellipse cx="70" cy="118" rx="26" ry="18" fill="#F7F1E6"/>
      <ellipse cx="112" cy="108" rx="26" ry="18" fill="#F7F1E6"/>
      <ellipse cx="94" cy="132" rx="26" ry="18" fill="#FBF7EF"/>
      <circle cx="150" cy="128" r="20" fill="#94491F" stroke="#E0C378" stroke-width="2"/>
      <circle cx="144" cy="122" r="2" fill="#D9A62E"/>
      <circle cx="154" cy="130" r="2" fill="#D9A62E"/>
      <circle cx="148" cy="134" r="2" fill="#D9A62E"/>`),
    masaladosa: iconWrap('#4A3320', `
      <path d="M50 150c10-60 60-90 110-70 6 40-30 78-80 84-14 2-26-4-30-14z" fill="#C89B3C" stroke="#241610" stroke-width="2.4"/>
      <path d="M64 132c14-32 44-52 78-46" stroke="#94491F" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.5"/>
      <ellipse cx="82" cy="126" rx="16" ry="11" fill="#D9A62E" opacity="0.85"/>
      <circle cx="77" cy="123" r="2" fill="#7A2331"/>
      <circle cx="88" cy="129" r="2" fill="#7A2331"/>`),
    plantation: iconWrap('#3D2817', `
      <circle cx="150" cy="50" r="22" fill="#D9A62E" opacity="0.5"/>
      <path d="M-10 130c40-30 70-10 100-24s70-8 120 10v90H-10z" fill="#5B3E2B"/>
      <path d="M-10 152c40-24 70-6 100-20s70-6 120 8v66H-10z" fill="#2B1B14"/>
      <circle cx="60" cy="120" r="4" fill="#7A2331"/>
      <circle cx="72" cy="108" r="4" fill="#7A2331"/>
      <circle cx="52" cy="106" r="4" fill="#7A2331"/>
      <path d="M62 118v-30" stroke="#E0C378" stroke-width="2"/>`),
    interior: iconWrap('#4A3320', `
      <path d="M60 90a40 40 0 0180 0v50H60V90z" fill="#241610" stroke="#E0C378" stroke-width="2.2"/>
      <rect x="30" y="140" width="140" height="8" fill="#241610"/>
      <rect x="70" y="148" width="12" height="30" fill="#2B1B14"/>
      <rect x="118" y="148" width="12" height="30" fill="#2B1B14"/>
      <ellipse cx="82" cy="140" rx="10" ry="7" fill="#3D2817" stroke="#E0C378" stroke-width="1.6"/>
      <ellipse cx="118" cy="140" rx="10" ry="7" fill="#3D2817" stroke="#E0C378" stroke-width="1.6"/>
      <path d="M78 128c-4 6 4 8 0 14" stroke="#E0C378" stroke-width="1.8" opacity="0.7" stroke-linecap="round"/>`),
    ambience: iconWrap('#3D2817', `
      <path d="M20 60a80 60 0 01160 0v50H20V60z" fill="#241610" stroke="#D9A62E" stroke-width="1.6" opacity="0.9"/>
      <circle cx="100" cy="45" r="16" fill="#D9A62E" opacity="0.18"/>
      <path d="M0 152h200v6H0z" fill="#241610"/>
      <path d="M56 130c-14 0-14 24 0 24M144 130c14 0 14 24 0 24" stroke="#C89B3C" stroke-width="2" fill="none" opacity="0.6"/>
      <path d="M40 152v-34a10 10 0 0110-10h6a10 10 0 0110 10v34" fill="none" stroke="#C89B3C" stroke-width="2.2" opacity="0.7"/>
      <path d="M160 152v-34a10 10 0 00-10-10h-6a10 10 0 00-10 10v34" fill="none" stroke="#C89B3C" stroke-width="2.2" opacity="0.7"/>
      <ellipse cx="60" cy="108" rx="13" ry="14" fill="#2B1B14"/>
      <circle cx="60" cy="86" r="10" fill="#2B1B14"/>
      <ellipse cx="140" cy="108" rx="13" ry="14" fill="#1F140E"/>
      <circle cx="140" cy="86" r="10" fill="#1F140E"/>
      <rect x="86" y="118" width="28" height="16" rx="3" fill="#5B3E2B" stroke="#D9A62E" stroke-width="1.4"/>
      <ellipse cx="92" cy="116" rx="7" ry="5" fill="#3D2817" stroke="#E0C378" stroke-width="1.2"/>
      <ellipse cx="108" cy="116" rx="7" ry="5" fill="#3D2817" stroke="#E0C378" stroke-width="1.2"/>
      <path d="M92 110c-3 4 3 5 0 9" stroke="#E0C378" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>
      <path d="M108 110c-3 4 3 5 0 9" stroke="#E0C378" stroke-width="1.4" opacity="0.7" stroke-linecap="round"/>
      <path d="M14 60c6-10 18-6 16 6" stroke="#7A2331" stroke-width="2" fill="none" opacity="0.5"/>
      <path d="M186 60c-6-10-18-6-16 6" stroke="#7A2331" stroke-width="2" fill="none" opacity="0.5"/>`),
    chatting: iconWrap('#4A3320', `
      <circle cx="70" cy="70" r="24" fill="#D9A62E" opacity="0.16"/>
      <path d="M46 150v-30c0-16 10-24 24-24s24 8 24 24" fill="none" stroke="#C89B3C" stroke-width="2.2" opacity="0.75"/>
      <ellipse cx="70" cy="86" rx="13" ry="14" fill="#241610"/>
      <circle cx="70" cy="64" r="10" fill="#241610"/>
      <path d="M124 150v-26c0-14 9-21 21-21s21 7 21 21" fill="none" stroke="#C89B3C" stroke-width="2.2" opacity="0.75"/>
      <ellipse cx="145" cy="104" rx="12" ry="13" fill="#1F140E"/>
      <circle cx="145" cy="83" r="9" fill="#1F140E"/>
      <rect x="94" y="128" width="26" height="14" rx="3" fill="#5B3E2B" stroke="#D9A62E" stroke-width="1.4"/>
      <ellipse cx="100" cy="126" rx="6" ry="4.5" fill="#3D2817" stroke="#E0C378" stroke-width="1.1"/>
      <ellipse cx="114" cy="126" rx="6" ry="4.5" fill="#3D2817" stroke="#E0C378" stroke-width="1.1"/>
      <path d="M58 60c6 6-4 8 2 14M158 78c6 6-4 8 2 14" stroke="#E0C378" stroke-width="1.6" opacity="0.6" stroke-linecap="round"/>`),
    canedecor: iconWrap('#4A3320', `
      <path d="M60 60v90M60 60c-10 6-10 14 0 20M60 80c-10 6-10 14 0 20M60 100c-10 6-10 14 0 20M60 60c10 6 10 14 0 20M60 80c10 6 10 14 0 20M60 100c10 6 10 14 0 20" stroke="#C89B3C" stroke-width="2" fill="none" opacity="0.75"/>
      <path d="M40 150h40" stroke="#C89B3C" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="140" cy="60" rx="26" ry="10" fill="#2B1B14" opacity="0.9"/>
      <path d="M114 60c0 30 8 50 26 70 18-20 26-40 26-70" fill="none" stroke="#D9A62E" stroke-width="2"/>
      <ellipse cx="140" cy="130" rx="8" ry="18" fill="#7A2331" opacity="0.55"/>
      <path d="M96 150c8-40 20-56 44-56" stroke="#5B3E2B" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6"/>`),
    archway: iconWrap('#3D2817', `
      <path d="M50 150V80a50 50 0 01100 0v70" fill="none" stroke="#D9A62E" stroke-width="2.4"/>
      <path d="M62 150V82a38 38 0 0176 0v68" fill="#241610" opacity="0.9"/>
      <circle cx="100" cy="60" r="14" fill="#D9A62E" opacity="0.3"/>
      <path d="M70 78c-6 10 6 12 0 22s6 12 0 22" stroke="#7A2331" stroke-width="2" fill="none" opacity="0.55" stroke-linecap="round"/>
      <path d="M130 78c-6 10 6 12 0 22s6 12 0 22" stroke="#7A2331" stroke-width="2" fill="none" opacity="0.55" stroke-linecap="round"/>
      <path d="M40 150h120" stroke="#241610" stroke-width="6"/>`),
    stilllife: iconWrap('#4A3320', `
      <ellipse cx="100" cy="150" rx="70" ry="10" fill="#241610" opacity="0.7"/>
      <path d="M60 150v-40a14 18 0 0128 0v40z" fill="#94491F" stroke="#D9A62E" stroke-width="1.8"/>
      <path d="M60 118c6 4 22 4 28 0" stroke="#D9A62E" stroke-width="1.4" opacity="0.6"/>
      <path d="M108 150l-6-52h30l-6 52z" fill="#2B1B14" stroke="#E0C378" stroke-width="2"/>
      <ellipse cx="123" cy="98" rx="15" ry="4" fill="#E0C378"/>
      <circle cx="150" cy="130" r="9" fill="#1F140E"/>
      <circle cx="164" cy="140" r="7" fill="#241610"/>
      <circle cx="145" cy="144" r="6" fill="#1F140E"/>`),
    family: iconWrap('#3D2817', `
      <path d="M30 152v-40c0-14 10-22 24-22h92c14 0 24 8 24 22v40" fill="none" stroke="#C89B3C" stroke-width="2" opacity="0.5"/>
      <ellipse cx="58" cy="112" rx="12" ry="13" fill="#241610"/>
      <circle cx="58" cy="92" r="9" fill="#241610"/>
      <ellipse cx="100" cy="118" rx="9" ry="10" fill="#1F140E"/>
      <circle cx="100" cy="102" r="7" fill="#1F140E"/>
      <ellipse cx="142" cy="112" rx="12" ry="13" fill="#241610"/>
      <circle cx="142" cy="92" r="9" fill="#241610"/>
      <rect x="70" y="132" width="60" height="16" rx="3" fill="#5B3E2B" stroke="#D9A62E" stroke-width="1.4"/>
      <ellipse cx="80" cy="130" rx="6" ry="4.5" fill="#3D2817" stroke="#E0C378" stroke-width="1.1"/>
      <ellipse cx="100" cy="130" rx="6" ry="4.5" fill="#3D2817" stroke="#E0C378" stroke-width="1.1"/>
      <ellipse cx="120" cy="130" rx="6" ry="4.5" fill="#3D2817" stroke="#E0C378" stroke-width="1.1"/>`),
    lounge: iconWrap('#4A3320', `
      <path d="M30 150v-30a14 14 0 0114-14h112a14 14 0 0114 14v30" fill="#241610" stroke="#D9A62E" stroke-width="2"/>
      <rect x="46" y="112" width="36" height="18" rx="6" fill="#7A2331" opacity="0.75"/>
      <rect x="90" y="112" width="36" height="18" rx="6" fill="#94491F" opacity="0.75"/>
      <rect x="134" y="112" width="24" height="18" rx="6" fill="#7A2331" opacity="0.6"/>
      <circle cx="160" cy="60" r="10" fill="#D9A62E" opacity="0.5"/>
      <path d="M160 70v20" stroke="#D9A62E" stroke-width="1.6" opacity="0.6"/>
      <path d="M40 150c4-30 14-46 30-52" stroke="#5B3E2B" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>`),
    terrace: iconWrap('#3D2817', `
      <path d="M20 100l80-46 80 46" fill="none" stroke="#D9A62E" stroke-width="2.2"/>
      <path d="M40 100v50M160 100v50" stroke="#C89B3C" stroke-width="2"/>
      <path d="M40 150h120" stroke="#241610" stroke-width="6"/>
      <ellipse cx="80" cy="128" rx="10" ry="6" fill="#5B3E2B" stroke="#D9A62E" stroke-width="1.4"/>
      <ellipse cx="120" cy="128" rx="10" ry="6" fill="#5B3E2B" stroke="#D9A62E" stroke-width="1.4"/>
      <path d="M60 100c0-14 8-22 20-22M140 100c0-14-8-22-20-22" stroke="#7A2331" stroke-width="2" fill="none" opacity="0.5"/>
      <circle cx="100" cy="66" r="8" fill="#D9A62E" opacity="0.4"/>`),
    beans: iconWrap('#4A3320', `
      <ellipse cx="72" cy="90" rx="22" ry="16" fill="#2B1B14" stroke="#E0C378" stroke-width="1.8" transform="rotate(-20 72 90)"/>
      <path d="M60 88q12-14 24 0" stroke="#E0C378" stroke-width="1.6" fill="none" transform="rotate(-20 72 90)"/>
      <ellipse cx="120" cy="70" rx="20" ry="14" fill="#3D2817" stroke="#E0C378" stroke-width="1.8" transform="rotate(15 120 70)"/>
      <path d="M110 68q10-12 20 0" stroke="#E0C378" stroke-width="1.6" fill="none" transform="rotate(15 120 70)"/>
      <ellipse cx="100" cy="130" rx="26" ry="18" fill="#241610" stroke="#E0C378" stroke-width="1.8" transform="rotate(-5 100 130)"/>
      <path d="M86 128q14-16 28 0" stroke="#E0C378" stroke-width="1.6" fill="none" transform="rotate(-5 100 130)"/>
      <ellipse cx="145" cy="120" rx="18" ry="13" fill="#2B1B14" stroke="#E0C378" stroke-width="1.8" transform="rotate(30 145 120)"/>`),
  };
  /* ---------- MENU DATA + FILTER ---------- */
  const menuItems = [
    {name:'Madras Filter Kaapi', cat:'coffee', price:'₹60', roast:3, img:'https://images.unsplash.com/photo-1587955245893-389f2215c6eb?q=80&w=700&auto=format&fit=crop', desc:'Our house decoction, milk and sugar, poured tumbler to davara to build the froth.'},
    {name:'Chukku Kaapi', cat:'coffee', price:'₹70', roast:2, img:'https://images.unsplash.com/photo-1636920272028-c27f1ae474c3?q=80&w=700&auto=format&fit=crop', desc:'Dry ginger and spiced decoction, a warming after-meal digestive kaapi.'},
    {name:'Iced Filter Coffee', cat:'coffee', price:'₹90', roast:2, img:'https://images.unsplash.com/photo-1785840807835-88797dbbe7c6?q=80&w=700&auto=format&fit=crop', desc:'Chilled decoction and milk over ice, poured slow at the table.'},
    {name:'Kaapi Milkshake', cat:'coffee', price:'₹110', roast:3, img:'https://images.unsplash.com/photo-1583836632332-53825ce55a03?q=80&w=700&auto=format&fit=crop', desc:'Cold filter coffee blended thick with milk and a scoop of ice cream.'},
    {name:'Sakkarai Kaapi', cat:'coffee', price:'₹65', roast:4, img:'https://images.unsplash.com/photo-1619581073186-5b4ae1b0caad?q=80&w=700&auto=format&fit=crop', desc:'Our dark roast decoction sweetened with jaggery instead of sugar.'},
    {name:'Ghee Roast Dosa', cat:'food', price:'₹150', roast:0, img:'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=700&auto=format&fit=crop', desc:'Crisp fermented-batter dosa finished with a generous layer of ghee, served with sambar and chutneys.'},
    {name:'Idli Sambar', cat:'food', price:'₹80', roast:0, img:'https://images.unsplash.com/photo-1741376509047-66dae5df90f9?q=80&w=700&auto=format&fit=crop', desc:'Steamed rice cakes with hot sambar and coconut, tomato chutneys.'},
    {name:'Ven Pongal', cat:'food', price:'₹90', roast:0, img:'https://images.unsplash.com/photo-1625398407796-82650a8c135f?q=80&w=700&auto=format&fit=crop', desc:'Soft-cooked rice and moong dal tempered with pepper, cumin and cashew.'},
    {name:'Medu Vada', cat:'food', price:'₹70', roast:0, img:'https://images.unsplash.com/photo-1683533678059-63c6a0e9e3ef?q=80&w=700&auto=format&fit=crop', desc:'Crisp urad dal fritters, soft inside, served with sambar and coconut chutney.'},
    {name:'Mysore Masala Dosa', cat:'food', price:'₹140', roast:0, img:'https://images.unsplash.com/photo-1694849789325-914b71ab4075?q=80&w=700&auto=format&fit=crop', desc:'Spiced red chutney layered inside a crisp dosa with potato masala.'},
  ];
  const menuGrid = document.getElementById('menu-grid');
  function renderMenu(filter){
    menuGrid.innerHTML = '';
    menuItems.filter(m => filter==='all' || m.cat===filter).forEach(m => {
      const card = document.createElement('div');
      card.className = 'menu-card reveal';
      const roastDots = m.cat === 'coffee'
        ? `<div class="roast-gauge"><span class="lbl">Roast</span><div class="roast-dots">${[1,2,3,4].map(i=>`<i class="${i<=m.roast?'on':''}"></i>`).join('')}</div></div>`
        : '';
      const media = m.icon
        ? ICONS[m.icon].replace('role="img"', `role="img" aria-label="${m.name} — ${m.desc}"`)
        : `<img src="${m.img}" alt="${m.name} — ${m.desc}" loading="lazy" onerror="this.parentElement.classList.add('img-fallback'); this.remove();">`;
      card.innerHTML = `
        <div class="img-wrap">${media}</div>
        <div class="body">
          <div class="row-top"><h4>${m.name}</h4><span class="price">${m.price}</span></div>
          <p class="desc">${m.desc}</p>
          ${roastDots}
        </div>`;
      menuGrid.appendChild(card);
      io.observe(card);
    });
  }
  renderMenu('all');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.filter);
    });
  });

  /* ---------- GALLERY ---------- */
  const galleryImgs = [
    {src:'https://images.unsplash.com/photo-1660915223003-7df0db2e57d8?q=80&w=900&auto=format&fit=crop', alt:'Traditional Tamil house with a red tiled roof', cap:'the tiled roof we borrowed our warmth from', r:-3},
    {src:'https://images.unsplash.com/photo-1757816385288-0ae5c7e705fc?q=80&w=900&auto=format&fit=crop', alt:'Server in a checked shirt serving food', cap:'served with a smile, the old way', r:2.5},
    {src:'https://images.unsplash.com/photo-1755769008105-7db1c8a65d44?q=80&w=900&auto=format&fit=crop', alt:'Three young women in silk saris', cap:'Sunday best — kaapi comes after', r:-2},
    {src:'https://images.unsplash.com/photo-1638125003135-e4420c17cd3b?q=80&w=900&auto=format&fit=crop', alt:'Heritage building with many windows under a tiled roof', cap:'a thinnai to sit on, windows to watch the street', r:3},
    {src:'https://images.unsplash.com/photo-1791138690842-501eae49f09e?q=80&w=900&auto=format&fit=crop', alt:'Woman in a red and green sari behind a banana leaf', cap:'banana leaf, always', r:2},
    {src:'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=900&auto=format&fit=crop', alt:'Temple gopuram lit against the night sky', cap:'the gopuram, glowing after dark', r:-3},
    {src:'https://images.unsplash.com/photo-1668749543729-9fbd709751ca?q=80&w=900&auto=format&fit=crop', alt:'Old house with trees in front', cap:'shade, tiles & slow afternoons', r:2.5},
    {src:'https://images.unsplash.com/photo-1787115527258-5869ff36044a?q=80&w=900&auto=format&fit=crop', alt:'Woman in a red and black checked sari carrying a vegetable basket', cap:'fresh from the market, straight to the kitchen', r:-2},
  ];
  const galleryGrid = document.getElementById('gallery-grid');
  function galleryMedia(g){
    return g.icon
      ? ICONS[g.icon].replace('role="img"', `role="img" aria-label="${g.alt}"`)
      : `<img src="${g.src}" alt="${g.alt}" loading="lazy" onerror="this.parentElement.classList.add('img-fallback'); this.remove();">`;
  }
  galleryImgs.forEach((g, i) => {
    const el = document.createElement('figure');
    el.className = 'gallery-item polaroid';
    el.style.setProperty('--r', (g.r || 0) + 'deg');
    el.innerHTML = `<div class="ph">${galleryMedia(g)}</div><figcaption>${g.cap || ''}</figcaption>`;
    const im = el.querySelector('img');
    if (im) im.onerror = () => { el.classList.add('img-fallback'); im.remove(); };
    el.addEventListener('click', () => openLightbox(i));
    galleryGrid.appendChild(el);
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  let lbIndex = 0;
  function openLightbox(i){
    lbIndex = i;
    lbImg.innerHTML = galleryMedia(galleryImgs[i]);
    document.getElementById('lb-cap').textContent = galleryImgs[i].cap || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){ lightbox.classList.remove('open'); document.body.style.overflow=''; }
  function navLightbox(dir){
    lbIndex = (lbIndex + dir + galleryImgs.length) % galleryImgs.length;
    lbImg.innerHTML = galleryMedia(galleryImgs[lbIndex]);
    document.getElementById('lb-cap').textContent = galleryImgs[lbIndex].cap || '';
  }
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => navLightbox(-1));
  document.getElementById('lb-next').addEventListener('click', () => navLightbox(1));
  lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if(!lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') navLightbox(-1);
    if(e.key === 'ArrowRight') navLightbox(1);
  });

  /* ---------- TESTIMONIALS CAROUSEL ---------- */
  const track = document.getElementById('testi-track');
  const slides = track.children.length;
  const dotsWrap = document.getElementById('testi-dots');
  let tIndex = 0, tTimer;
  for(let i=0;i<slides;i++){
    const d = document.createElement('button');
    if(i===0) d.classList.add('active');
    d.addEventListener('click', () => { goTo(i); resetTimer(); });
    dotsWrap.appendChild(d);
  }
  function goTo(i){
    tIndex = i;
    track.style.transform = `translateX(-${i*100}%)`;
    [...dotsWrap.children].forEach((d,idx)=>d.classList.toggle('active', idx===i));
  }
  function resetTimer(){ clearInterval(tTimer); tTimer = setInterval(()=>goTo((tIndex+1)%slides), 5500); }
  resetTimer();

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!isOpen) item.classList.add('open');
    });
  });

  /* ---------- FLOATING LABEL "FILLED" STATE FOR SELECT ---------- */
  document.querySelectorAll('.field select').forEach(sel => {
    sel.addEventListener('change', () => sel.closest('.field').classList.toggle('filled', sel.value !== ''));
  });

  /* ---------- RESERVATION FORM VALIDATION ---------- */
  const reserveForm = document.getElementById('reserve-form');
  reserveForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const checks = [
      {id:'r-name', test: v => v.trim().length > 1},
      {id:'r-phone', test: v => /^[0-9+\-\s()]{7,}$/.test(v.trim())},
      {id:'r-email', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())},
      {id:'r-date', test: v => v.trim().length > 0},
      {id:'r-time', test: v => v.trim().length > 0},
      {id:'r-guests', test: v => v.trim().length > 0},
    ];
    checks.forEach(c => {
      const el = document.getElementById(c.id);
      const field = el.closest('.field');
      const ok = c.test(el.value);
      field.classList.toggle('invalid', !ok);
      if(!ok) valid = false;
    });
    if(valid){
      document.getElementById('reserve-fields').style.display = 'none';
      document.getElementById('reserve-success').classList.add('show');
      reserveForm.reset();
    }
  });

  /* ---------- CONTACT + NEWSLETTER (demo submit) ---------- */
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Message Sent ✓';
    e.target.reset();
    setTimeout(() => btn.textContent = original, 2600);
  });
  document.getElementById('ns-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'Subscribed ✓';
    e.target.reset();
    setTimeout(() => btn.textContent = original, 2600);
  });

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
