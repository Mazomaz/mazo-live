async function load(){
  const res = await fetch('content.json', { cache: 'no-store' });
  const data = await res.json();

  if (data.accent) document.documentElement.style.setProperty('--accent', data.accent);

  document.getElementById('artistName').textContent = data.name || 'MAZO';
  document.getElementById('tagline').textContent = data.tagline || '';
  document.getElementById('urxCopy').textContent = data.urx?.copy || '';

  
  const ICONS = {
    Instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm9 2H7.5A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4Zm-4.5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.25 6.8a1.05 1.05 0 1 1-1.05 1.05 1.05 1.05 0 0 1 1.05-1.05Z"/></svg>`,
    YouTube: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31.7 31.7 0 0 0 2 12a31.7 31.7 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 22 12a31.7 31.7 0 0 0-.4-4.8ZM10 15.2V8.8L16 12l-6 3.2Z"/></svg>`,
    SoundCloud: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 10.3V20H7.6c-1.6 0-2.9-1.3-2.9-2.9 0-1.4 1-2.6 2.3-2.8.4-2.1 2.2-3.8 4-4ZM13 8.6c3.4.3 6 3.2 6 6.6 0 2.7-2.2 4.8-4.8 4.8H13V8.6Z"/></svg>`,
    WhatsApp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.4c-.3.9-1.6 1.7-2.2 1.8-.6.1-1.3.2-2.2-.1-2.7-1-4.6-3.3-5.2-4.2-.6-.9-1.9-2.6-1.9-4.4s1-2.6 1.4-3 .8-.4 1.1-.4h.8c.3 0 .6-.1.8.6l1 2.5c.1.3.1.6 0 .8-.1.2-.2.3-.4.5l-.4.4c-.2.2-.4.4-.2.7.2.3.8 1.3 1.8 2.1 1.2 1 2.2 1.3 2.5 1.4.3.1.6.1.8-.2l.6-.8c.2-.3.5-.3.8-.2l2.4 1.1c.3.2.6.3.6.6 0 .3 0 .8-.2 1.2Z"/></svg>`,
    Snapchat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3c3 0 4.8 2.4 4.8 5.1v.8c0 .7.3 1 .9 1.3.4.2 1.1.3 1.1.9 0 .5-.4.8-1.2 1.1-.7.3-1.2.5-1.5 1-.2.4-.1.8.2 1.1.6.6 1.9.8 1.9 1.6 0 .6-.7.8-1.5.9-.7.1-1.6.2-2.2.8-.5.5-.4 1.5-1.4 1.5-.8 0-1.3-.5-2.1-.5s-1.3.5-2.1.5c-1 0-.9-1-1.4-1.5-.6-.6-1.5-.7-2.2-.8-.8-.1-1.5-.3-1.5-.9 0-.8 1.3-1 1.9-1.6.3-.3.4-.7.2-1.1-.3-.5-.8-.7-1.5-1-.8-.3-1.2-.6-1.2-1.1 0-.6.7-.7 1.1-.9.6-.3.9-.6.9-1.3v-.8C7.2 5.4 9 3 12 3Z"/></svg>`
  };

  const nav = document.getElementById('socialButtons');
  nav.innerHTML = '';
  (data.socials || []).forEach(s => {
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = s.href;
    a.target = '_blank';
    a.rel = 'noopener';
    const icon = ICONS[s.label] || '';
    a.innerHTML = `${icon}<span>${s.label}</span>`;
    nav.appendChild(a);
  });

  // YouTube
  const yt = document.getElementById('ytEmbed');
  yt.className = 'embed';
  yt.innerHTML = '';
  const ytUrl = data.featured?.youtube || '';
  const vid = extractYouTubeId(ytUrl);
  const ytSrc = vid ? `https://www.youtube.com/embed/${vid}?rel=0` : '';
  yt.appendChild(makeIframe(ytSrc, 'YouTube'));

  // SoundCloud
  const sc = document.getElementById('scEmbed');
  sc.className = 'embed';
  sc.innerHTML = '';
  const scUrl = data.featured?.soundcloud || '';
  const scSrc = scUrl ? `https://w.soundcloud.com/player/?url=${encodeURIComponent(scUrl)}&color=%23ff4d00&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true` : '';
  sc.appendChild(makeIframe(scSrc, 'SoundCloud', true));

  // Performances
  const list = document.getElementById('perfList');
  list.innerHTML = '';
  (data.performances || []).forEach(p => {
    const div = document.createElement('div');
    div.textContent = p;
    list.appendChild(div);
  });

  // URX button
  const ub = document.getElementById('urxBtn');
  ub.textContent = data.urx?.button_label || 'Explore URX';
  ub.href = data.urx?.button_href || '#';

  // Bookings
  const email = data.bookings?.email || '';
  const wa = data.bookings?.whatsapp || '';
  const emailLink = document.getElementById('emailLink');
  emailLink.href = email ? `mailto:${email}` : '#';
  emailLink.textContent = email ? `Email: ${email}` : 'Email';

  const waDigits = String(wa).replace(/\D+/g,'');
  const waLink = document.getElementById('waLink');
  waLink.href = waDigits ? `https://wa.me/${waDigits}` : '#';
  waLink.textContent = wa ? `WhatsApp: ${wa}` : 'WhatsApp';

  document.getElementById('year').textContent = new Date().getFullYear();
}

function makeIframe(src, title, allowAutoPlay=false){
  const iframe = document.createElement('iframe');
  iframe.loading = 'lazy';
  iframe.title = title;
  iframe.allow = allowAutoPlay ? 'autoplay' : 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.src = src || 'about:blank';
  return iframe;
}

function extractYouTubeId(url){
  if(!url) return '';
  const m1 = url.match(/[?&]v=([\w-]{11})/);
  if(m1) return m1[1];
  const m2 = url.match(/youtu\.be\/([\w-]{11})/);
  if(m2) return m2[1];
  const m3 = url.match(/\/shorts\/([\w-]{11})/);
  if(m3) return m3[1];
  return '';
}

// Darken-on-scroll effect
function heroScroll(){
  const hero = document.getElementById('hero');
  const overlay = document.getElementById('heroOverlay');
  const max = hero.offsetHeight || window.innerHeight;
  const y = window.scrollY || 0;
  const t = Math.min(1, y / (max * 0.9));
  const a = 0.40 + (0.32 * t);
  overlay.style.background = `rgba(0,0,0,${a.toFixed(3)})`;
}
window.addEventListener('scroll', heroScroll, { passive:true });
window.addEventListener('resize', heroScroll);


// Reveal animations
function setupReveals(){
  const els = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el=>io.observe(el));
}

load().then(()=>{ heroScroll(); setupReveals(); }).catch(console.error);
