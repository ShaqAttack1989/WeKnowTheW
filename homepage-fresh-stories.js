(function (root) {
  'use strict';
  const feeds = ['/snack-shak-love-and-basketball.json', '/snack-shak-all-time.json', '/snack-shaq-posts.json', '/snack-shak-specials.json', '/snack-shak-breaking.json', '/snack-shak-final.json', '/snack-shak-latest.json'];
  const time = value => { const n = Date.parse(value || ''); return Number.isFinite(n) ? n : 0; };
  const updated = post => Math.max(time(post.published), time(post.updated));
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  function storyKeys(post) {
    const keys = ['slug:' + normalize(post.slug), 'title:' + normalize(post.title)];
    if (post.dashboardUrl) {
      try {
        const url = new URL(post.dashboardUrl, 'https://www.weknowthew.com');
        url.hash = '';
        [...url.searchParams.keys()].filter(key => key === 'cb' || key.startsWith('utm_')).forEach(key => url.searchParams.delete(key));
        url.searchParams.sort();
        keys.push('url:' + url.pathname + url.search);
      } catch { /* The slug and title still identify this story. */ }
    }
    return keys;
  }
  function selectStories(groups, now = Date.now()) {
    const eligible = groups.flat().filter(post => post && post.slug && post.title && post.published && time(post.published) && time(post.published) <= now && post.type !== 'intro' && !post.draft && !['draft', 'scheduled'].includes(post.status) && !post.homepageHidden);
    eligible.sort((a, b) => updated(b) - updated(a) || time(b.published) - time(a.published) || Number(b.priority || 0) - Number(a.priority || 0) || a.slug.localeCompare(b.slug));
    const seen = new Set();
    return eligible.filter(post => {
      const keys = storyKeys(post), duplicate = keys.some(key => seen.has(key));
      keys.forEach(key => seen.add(key));
      return !duplicate;
    });
  }
  // Allocate every article position together so lazy loading and refresh order
  // cannot put a featured story back into another homepage section.
  function easternDay(value) {
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(value));
    const part = type => parts.find(item => item.type === type).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
  }
  function editorialDay(post) {
    const latest = [post?.published, post?.updated].filter(Boolean).sort((a, b) => time(a) - time(b)).pop();
    return typeof latest === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(latest) ? latest : easternDay(latest || updated(post));
  }
  function calendarWeek(now = Date.now()) {
    const today = new Date(easternDay(now) + 'T12:00:00Z');
    const start = new Date(today);
    start.setUTCDate(today.getUTCDate() - (today.getUTCDay() + 6) % 7);
    const end = new Date(start); end.setUTCDate(start.getUTCDate() + 7);
    const last = new Date(end); last.setUTCDate(end.getUTCDate() - 1);
    const label = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' }).formatRange(start, last);
    return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10), label };
  }
  function allocateStories(stories, now = Date.now()) {
    // Rank refreshed reporting by its latest editorial date. Previously the original
    // publication date took precedence, hiding important updates like Fulwiley's DA review.
    const chronological = [...stories].sort((a, b) => updated(b) - updated(a) || time(b.published) - time(a.published) || Number(b.priority || 0) - Number(a.priority || 0) || a.slug.localeCompare(b.slug));
    // Latest stories always follow editorial date; pins cannot displace fresher reporting.
    const newest = chronological.slice(0, 3), week = calendarWeek(now);
    const newestSlugs = new Set(newest.map(post => post.slug));
    const thisWeeksStories = chronological.filter(post => {
      const day = editorialDay(post);
      return day >= week.start && day < week.end;
    });
    const weekly = thisWeeksStories.filter(post => !newestSlugs.has(post.slug));
    // Keep the weekly panel useful when the newest cards already occupy every
    // story published this week. Older coverage is explicitly labeled in the UI.
    const recent = chronological.filter(post => !newestSlugs.has(post.slug)).slice(0, 4);
    return { newest, weekly, recent, week };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { selectStories, allocateStories, calendarWeek };
  if (!root.document) return;
  root.WHomeStories = { load: refresh, selectStories, allocateStories, calendarWeek };
  const safe = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[ch]));
  const safeUrl = value => /^(\/[^/]|https:\/\/)/.test(String(value || '')) ? value : '';
  const href = post => safeUrl(post.dashboardUrl) || `/${post.type === 'feature' ? 'food-for-thought' : 'snack-shak-bytes'}.html?post=${encodeURIComponent(post.slug)}#story`;
  const date = post => new Date(updated(post)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  // The full comparison graphic remains on the article page. Its homepage
  // preview uses the original, credited photo panels at their native proportions.
  function goatPreview(image) {
    const players = [
      { name:'Maya Moore', note:'4 titles · 1 MVP', x:110, y:687, color:'#5ddbd1' },
      { name:'A’ja Wilson', note:'3 titles · 5 MVPs', x:1130, y:687, color:'#ff806e' },
      { name:'Diana Taurasi', note:'3 titles · 1 MVP', x:110, y:1648, color:'#ffa465' },
      { name:'Candace Parker', note:'3 titles · 2 MVPs', x:1130, y:1648, color:'#f4ce61' }
    ];
    const panels = players.map((player, index) => {
      const x = 24 + index * 292;
      const scale = 276 / 441;
      return `<defs><clipPath id="goat-photo-${index}"><rect x="${x}" y="104" width="276" height="366"/></clipPath></defs>
        <g clip-path="url(#goat-photo-${index})"><image href="${safe(image)}" x="${x - player.x * scale}" y="${104 - player.y * scale}" width="${2160 * scale}" height="${2700 * scale}"/></g>
        <rect x="${x}" y="470" width="276" height="5" fill="${player.color}"/>
        <text x="${x + 8}" y="513" fill="#ffffff" font-size="29" font-weight="800">${safe(player.name)}</text>
        <text x="${x + 8}" y="549" fill="${player.color}" font-size="23" font-weight="650">${safe(player.note)}</text>`;
    }).join('');
    return `<svg class="goat-home-preview" viewBox="0 0 1200 650" aria-hidden="true" focusable="false">
      <rect width="1200" height="650" fill="#191329"/>
      <path d="M0 0H1200V96H0Z" fill="#2b1943"/>
      <g font-family="Arial, Helvetica, sans-serif">
        <text x="24" y="34" fill="#d8ff4f" font-size="21" font-weight="700" letter-spacing="2">WE KNOW THE W · WNBA LEGENDS</text>
        <text x="24" y="84" fill="#ffffff" font-size="52" font-weight="900">THE G.O.A.T. DEBATE</text>
        ${panels}
        <path d="M24 578H1176" stroke="#544366" stroke-width="2"/>
        <text x="24" y="613" fill="#e0d5eb" font-size="21">Photos: Lorie Shaull (Moore, Wilson, Parker) · John Mac (Taurasi)</text>
        <text x="24" y="639" fill="#bcaecb" font-size="18">CC BY-SA 4.0 / 2.0 · Photo credits in the story</text>
      </g>
    </svg>`;
  }
  function card(post, index) {
    const isUSA3x3Guide = post.slug === 'usa-womens-3x3-americup-2026-watch-guide' || String(post.dashboardUrl || '').includes('usa-3x3-americup-2026') || /3x3 Watch Guide/i.test(post.title || '');
    const fallbackImage = isUSA3x3Guide ? 'https://storage.googleapis.com/usab-com-prod/upload/2026/08/18/aae2ef13-531c-4768-843d-935df11af515.jpeg' : '';
    const image = safeUrl(post.storyImage || post.image || post.imageUrl || post.photo || post.thumbnail) || fallbackImage;
    const imageAlt = post.imageAlt || (fallbackImage ? 'USA 3x3 women’s players huddle during 2026 Women’s Series play; Aerial Powers wears No. 10.' : post.title);
    const isGoat = post.slug === 'aja-wilson-has-claimed-no-1-wnba-goat-debate';
    const isSabally = post.slug === 'satou-sabally-unrivaled-laces-2027';
    const fit = isSabally ? 'cover' : (post.imageFit === 'contain' ? 'contain' : 'cover');
    const focus = /^[\d.%\s]+$/.test(post.imageFocus || '') ? post.imageFocus : (fallbackImage ? '50% 42%' : '50% 35%');
    const eager = index < 3 || post.slug === 'usa-womens-3x3-americup-2026-watch-guide';
    const media = !image ? '' : isGoat
      ? `<figure class="season-story-media is-goat-preview" role="img" aria-label="${safe(imageAlt)}">${goatPreview(image)}</figure>`
      : `<figure class="season-story-media${isSabally ? ' is-sabally-preview' : ''}"><img src="${safe(image)}" alt="${safe(imageAlt)}" loading="${eager ? 'eager' : 'lazy'}" fetchpriority="${eager ? 'high' : 'auto'}" decoding="async" style="object-fit:${fit};object-position:${isSabally ? '50% 0%' : focus}">${isSabally ? '<small class="season-photo-credit">John Mac · CC BY-SA 2.0</small>' : `<span>${safe(post.seriesLabel || 'SNACK SHAK')}</span>`}</figure>`;
    return `<a class="season-story${index === 0 ? ' season-story-lead' : ''}" href="${safe(href(post))}" data-story-slug="${safe(post.slug)}">${media}<div class="season-story-copy"><p class="season-story-label">${safe(date(post))}${isSabally ? ' · Snack Shak Byte' : ''}</p><h3>${safe(post.title)}</h3><p>${safe(post.dek || '')}</p><b>Read the story <span aria-hidden="true">→</span></b></div></a>`;
  }
  const snapshots = new Map();
  let pending = null;
  function render(stories) {
    const zones = [['#freshTopStories', 3]];
    let cursor = 0;
    zones.forEach(([selector, count]) => {
      const host = document.querySelector(selector);
      if (!host) return;
      const chosen = stories.slice(cursor, cursor + count);
      cursor += chosen.length;
      const signature = JSON.stringify(chosen);
      if (host.dataset.storySignature === signature) return;
      host.dataset.storySignature = signature;
      host.innerHTML = chosen.map((post, index) => card(post, selector === '#freshTopStories' ? index : index + 1)).join('');
      host.hidden = !chosen.length;
    });
  }
  function refresh(force = false) {
    if (pending) return pending;
    pending = Promise.allSettled(feeds.map(async url => {
      let payload;
      if (root.WHomeData?.get) payload = await root.WHomeData.get(url, { ttl: 300000, force });
      else {
        const response = await fetch(url, { headers: { Accept: 'application/json' }, cache: 'default' });
        if (!response.ok) throw new Error('Article feed unavailable');
        payload = await response.json();
      }
      if (!Array.isArray(payload.posts)) throw new Error('Invalid article feed');
      snapshots.set(url, payload.posts);
    })).then(() => {
      const plan = allocateStories(selectStories([...snapshots.values()]));
      plan.unavailable = snapshots.size === 0;
      render(plan.newest);
      root.dispatchEvent(new CustomEvent('wktw:homepage-stories', { detail: plan }));
      return plan;
    }).finally(() => { pending = null; });
    return pending;
  }
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    refresh();
  };
  const firstZone = document.querySelector('#freshTopStories');
  if (firstZone && 'IntersectionObserver' in root) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    }, { rootMargin: '220px 0px', threshold: 0.01 });
    observer.observe(firstZone);
  } else if (firstZone) {
    if (root.requestIdleCallback) root.requestIdleCallback(start, { timeout: 1600 });
    else setTimeout(start, 900);
  }
  setInterval(() => { if (started && !document.hidden) refresh(); }, 300000);
  root.addEventListener('focus', () => { if (started) refresh(); });
  window.addEventListener('wktw:data-updated', event => {
    if (started && String(event.detail?.url || '').split('?')[0].match(/^\/snack-sha[kq]-/)) refresh();
  });
  document.addEventListener('visibilitychange', () => { if (started && !document.hidden) refresh(); });
})(typeof window !== 'undefined' ? window : globalThis);
