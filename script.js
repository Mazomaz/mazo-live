async function load(){
  const res = await fetch('content.json', { cache: 'no-store' });
  const data = await res.json();

  if (data.accent) document.documentElement.style.setProperty('--accent', data.accent);

  document.getElementById('artistName').textContent = data.name || 'MAZO';
  document.getElementById('tagline').textContent = data.tagline || '';
  document.getElementById('urxCopy').textContent = data.urx?.copy || '';

  const nav = document.getElementById('socialButtons');
  nav.innerHTML = '';
  (data.socials || []).forEach(s => {
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = s.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = s.label;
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

load().then(heroScroll).catch(console.error);
