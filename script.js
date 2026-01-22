async function loadContent(){
  const res = await fetch('content.json', { cache: 'no-store' });
  const data = await res.json();

  // Accent color
  if (data?.site?.accent) document.documentElement.style.setProperty('--accent', data.site.accent);

  // Header
  document.getElementById('siteTitle').textContent = data.site.title || 'DJ MaZo';
  document.getElementById('siteTagline').textContent = data.site.tagline || '';
  const cta1 = document.getElementById('ctaPrimary');
  cta1.textContent = data.site.ctaPrimary?.label || 'Watch';
  cta1.href = data.site.ctaPrimary?.href || '#watch';
  const cta2 = document.getElementById('ctaSecondary');
  cta2.textContent = data.site.ctaSecondary?.label || 'Listen';
  cta2.href = data.site.ctaSecondary?.href || '#listen';

  // Highlights pills
  const hl = document.getElementById('heroHighlights');
  hl.innerHTML = '';
  (data.hero?.highlights || []).forEach(t => {
    const pill = document.createElement('div');
    pill.className = 'pill';
    pill.textContent = t;
    hl.appendChild(pill);
  });

  // Links
  const grid = document.getElementById('linksGrid');
  grid.innerHTML = '';
  (data.links || []).forEach(l => {
    const a = document.createElement('a');
    a.className = 'link';
    a.href = l.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = `<span>${l.label}</span><span class="small">Open →</span>`;
    grid.appendChild(a);
  });

  // YouTube embeds
  const ytWrap = document.getElementById('youtubeEmbeds');
  ytWrap.innerHTML = '';
  (data.embeds?.youtube || []).forEach(item => {
    const url = item.url || '';
    const id = extractYouTubeId(url);
    let src = '';
    if (id) {
      src = `https://www.youtube.com/embed/${id}?rel=0`;
    } else {
      // Fallback: embed a YouTube search for the channel/handle/name (works without a video ID)
      const q = deriveYouTubeQuery(url) || 'DJ MaZo';
      src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(q)}`;
    }
    ytWrap.appendChild(makeEmbed(item.title || 'YouTube', src, url));
  });

  // SoundCloud embeds
  const scWrap = document.getElementById('soundcloudEmbeds');
  scWrap.innerHTML = '';
  (data.embeds?.soundcloud || []).forEach(item => {
    const url = item.url || '';
    const src = url ? `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23ff4d00&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true` : '';
    scWrap.appendChild(makeEmbed(item.title || 'SoundCloud', src, url, true));
  });

  // About
  document.getElementById('aboutTitle').textContent = data.about?.title || 'About';
  document.getElementById('aboutBody').textContent = data.about?.body || '';

  // URX
  document.getElementById('urxTitle').textContent = data.urx?.title || 'URX';
  document.getElementById('urxBody').textContent = data.urx?.body || '';
  const ub = document.getElementById('urxBtn');
  ub.textContent = data.urx?.button?.label || 'Explore URX';
  ub.href = data.urx?.button?.href || '#';

  // Bookings
  const email = data.bookings?.email || '';
  const phone = data.bookings?.phone || '';
  const wa = data.bookings?.whatsapp || '';

  const emailLink = document.getElementById('emailLink');
  emailLink.href = email ? `mailto:${email}` : '#';
  emailLink.textContent = email ? `Email: ${email}` : 'Email';

  const phoneLink = document.getElementById('phoneLink');
  phoneLink.href = phone ? `tel:${phone.replace(/\s+/g,'')}` : '#';
  phoneLink.textContent = phone ? `Call: ${phone}` : 'Call';

  const waLink = document.getElementById('waLink');
  const waDigits = wa.replace(/\D+/g,'');
  waLink.href = waDigits ? `https://wa.me/${waDigits}` : '#';
  waLink.textContent = wa ? `WhatsApp: ${wa}` : 'WhatsApp';

  document.getElementById('year').textContent = new Date().getFullYear();
}

function makeEmbed(title, src, fallbackUrl, isSoundCloud=false){
  const wrap = document.createElement('div');
  wrap.className = 'embed';
  if(!src){
    wrap.innerHTML = `<div style="padding:14px">
      <div style="font-weight:700; margin-bottom:6px">${escapeHtml(title)}</div>
      <div style="color:var(--muted); font-size:13px">Add a valid URL in <span class="mono">content.json</span>.</div>
    </div>`;
    return wrap;
  }
  const iframe = document.createElement('iframe');
  iframe.loading = 'lazy';
  iframe.allow = isSoundCloud ? 'autoplay' : 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = !isSoundCloud;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.src = src;
  wrap.appendChild(iframe);
  return wrap;
}

function deriveYouTubeQuery(url){
  if(!url) return '';
  // If it's a handle URL like https://www.youtube.com/@MAZO.DJ1
  const m = url.match(/youtube\.com\/@([^/?]+)/i);
  if(m) return m[1].replace(/\./g,' ');
  // If it's a channel URL, just return the last segment
  const c = url.match(/youtube\.com\/channel\/([^/?]+)/i);
  if(c) return c[1];
  return '';
}

function extractYouTubeId(url){
  if(!url) return '';
  // common patterns: watch?v=, youtu.be/, /shorts/
  const m1 = url.match(/[?&]v=([\w-]{11})/);
  if(m1) return m1[1];
  const m2 = url.match(/youtu\.be\/([\w-]{11})/);
  if(m2) return m2[1];
  const m3 = url.match(/\/shorts\/([\w-]{11})/);
  if(m3) return m3[1];
  return '';
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

loadContent().catch(err => {
  console.error(err);
  document.body.insertAdjacentHTML('afterbegin', '<div style="position:fixed;top:12px;left:12px;right:12px;background:#2b0b05;border:1px solid rgba(255,77,0,.5);padding:12px;border-radius:14px;color:#fff;z-index:9999">Could not load content.json. Make sure it is in the same folder as index.html.</div>');
});
