{
const $ = i => document.getElementById(i), all = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => CANDLES.find(c => c.id === id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
const inPreview = window.name === 'sd-preview';

// ---------- WhatsApp ----------
const wa = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
const HELLO = {
  hello: 'Hello Serendipity, I have a question about your candles.',
  custom: "Hello Serendipity, I'd like a custom candle. Here is what I have in mind: "
};
all('[data-wa]').forEach(a => a.href = wa(HELLO[a.dataset.wa] || HELLO.hello));
all('.phone').forEach(e => e.textContent = SHOP.phone);
all('.iglink').forEach(a => a.href = SHOP.instagram);
all('.fblink').forEach(a => a.href = SHOP.facebook);

// ---------- pictures: the lit photo sits over the unlit one ----------
const small3 = (c, m, big) => ` srcset="img/${c.id}-${m}-s.webp 600w, img/${c.id}-${m}.webp 800w" sizes="${big ? '100vw' : '(max-width:900px) 46vw, 40vw'}"`;
const pic = (c, extra = '') => `<span class="ph ${extra}"><img src="img/${c.id}-cold.webp"${small3(c, "cold", extra)} alt="${esc(c.name)} candle" width="800" height="1000" loading="lazy"><img class="lit" src="img/${c.id}-lit.webp"${small3(c, "lit", extra)} alt="" width="800" height="1000" loading="lazy"></span>`;
const card = c => `<a class="card" href="#candle-${c.id}">${pic(c)}<span class="nm">${esc(c.name)}</span><span class="ln">${esc(c.line)}</span><span class="pr">${esc(c.price || 'Price on WhatsApp')}</span></a>`;
const seen = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { rootMargin: '0px 0px -8% 0px' }) : null;
const lighter = seen && touch ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-30% 0px -30% 0px' }) : null;
const watch = root => { all('.r', root).forEach(e => seen && !calm ? seen.observe(e) : e.classList.add('in')); if (lighter) all('.card', root).forEach(e => lighter.observe(e)); };

$('feature').innerHTML = ['jar', 'peony', 'embrace', 'carved'].map(i => card(byId(i))).join('');

// ---------- trust ----------
const seals = () => SEALS.map((s, i) => `<div class="seal" style="--i:${i}"><img src="img/seal-${s.icon}.webp" alt="" width="320" height="320" loading="lazy"><b>${esc(s.name)}</b><p>${esc(s.text)}</p></div>`).join('');
all('[data-seals]').forEach(e => { e.innerHTML = seals(); e.classList.add('r'); });
if (REVIEWS.length) { $('kind').hidden = false; $('quotes').innerHTML = REVIEWS.map(r => { const c = byId(r.candle); return `<figure class="quote r">${c ? `<img src="img/${c.id}-lit.webp" alt="" width="800" height="1000" loading="lazy">` : ''}<blockquote>${esc(r.text)}</blockquote><figcaption>${esc([r.name, r.city].filter(Boolean).join(', '))}</figcaption></figure>`; }).join(''); }

// ---------- reels ----------
const film = f => `reels/${f}.mp4`, still = f => `reels/${f}.webp`;
$('strip').innerHTML = REELS.map((r, i) => `<button type="button" class="rl" data-i="${i}"><video muted loop playsinline preload="none" poster="${still(r.file)}" src="${film(r.file)}"></video><span>${esc(r.title)}</span></button>`).join('');
const roll = v => { const p = v.play(); if (p) p.catch(() => { /* the poster stays if the browser will not play it */ }); };
if (seen && !calm) { const near = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); if (e.isIntersecting) roll(v); else v.pause(); }), { threshold: .35 }); all('.rl').forEach(b => near.observe(b)); }
$('strip').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); $('strip').scrollBy({ left: d * $('strip').firstElementChild.offsetWidth, behavior: calm ? 'auto' : 'smooth' }); } });
let reel = 0, from = null;
const play = i => { reel = (i + REELS.length) % REELS.length; const r = REELS[reel], c = byId(r.go), v = $('vv'); v.poster = still(r.file); v.src = film(r.file); v.controls = calm; if (!calm) roll(v); $('vt').textContent = r.title; $('vgo').textContent = r.go === 'giftbox' ? 'See the gift box' : c ? 'See this candle' : 'See all candles'; $('vgo').href = c ? '#candle-' + c.id : '#candles'; };
const shut = () => { if ($('viewer').hidden) return; $('viewer').hidden = true; $('vv').pause(); document.body.classList.remove('viewing'); if (from) from.focus(); };
$('strip').addEventListener('click', e => { const b = e.target.closest('.rl'); if (!b) return; from = b; $('viewer').hidden = false; document.body.classList.add('viewing'); play(+b.dataset.i); $('vx').focus(); });
$('vx').onclick = shut; $('vprev').onclick = () => play(reel - 1); $('vnext').onclick = () => play(reel + 1); $('vgo').addEventListener('click', shut);
$('viewer').addEventListener('click', e => { if (e.target === $('viewer')) shut(); });
$('viewer').addEventListener('keydown', e => { if (e.key === 'ArrowRight') play(reel + 1); if (e.key === 'ArrowLeft') play(reel - 1); if (e.key === 'Tab') { const f = ['vx', 'vprev', 'vgo', 'vnext'].map($), k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? 3 : 1)) % 4].focus(); } });
{ let x = null; $('viewer').addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true }); $('viewer').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 60) play(reel + (d < 0 ? 1 : -1)); }); }

// ---------- moods ----------
let mood = 0;
$('moods').innerHTML = MOODS.map((m, i) => `<button type="button" data-i="${i}">${esc(m.name)}</button>`).join('');
$('moodpic').innerHTML = MOODS.map(m => `<img src="img/${m.id}-lit.webp" alt="${esc(byId(m.id).name)} candle, lit" width="800" height="1000" loading="lazy">`).join('');
const showMood = i => {
  mood = i; const m = MOODS[i], c = byId(m.id);
  all('button', $('moods')).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  all('img', $('moodpic')).forEach((b, k) => b.classList.toggle('on', k === i));
  $('moodsay').innerHTML = `<p>${esc(m.text)}</p><div class="act"><a class="btn foil" href="#candle-${c.id}">See the ${esc(c.name.replace(/^The /, '').toLowerCase())}</a><a class="btn thin" target="_blank" rel="noopener" href="${esc(wa(`Hello Serendipity, I'm planning "${m.name.toLowerCase()}" and like the ${c.name} candle in a ${m.scent.toLowerCase()} scent. Could you tell me the price?`))}"><svg class="i"><use href="#wa"/></svg>Ask about it</a></div>`;
};
$('moods').addEventListener('click', e => { const b = e.target.closest('button'); if (b) showMood(+b.dataset.i); });
showMood(0);

// ---------- all candles ----------
let type = 'All';
const drawGrid = () => {
  $('types').innerHTML = TYPES.map(t => `<button type="button" aria-pressed="${t === type}">${esc(t)}</button>`).join('');
  $('grid').innerHTML = CANDLES.filter(c => type === 'All' || c.type === type).map(card).join('');
  $('grid').classList.toggle('few', $('grid').children.length < 3); watch($('grid'));
};
$('types').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { type = b.textContent; drawGrid(); all('button', $('types'))[TYPES.indexOf(type)].focus(); } });
drawGrid();

// ---------- one candle ----------
let pick = { scent: SCENTS[0], n: 1 };
const drawProduct = c => {
  pick = { scent: SCENTS[0], n: 1 };
  $('product').innerHTML = `<div class="shot on" id="shot">${pic(c, 'big')}<button class="btn thin" id="light" type="button">Blow it out</button></div>
  <div class="info"><p class="crumb"><a href="#candles">All candles</a></p><h1>${esc(c.name)}</h1><p class="lead">${esc(c.text)}</p><p class="price">${esc(c.price || 'Price on WhatsApp')}</p>
  <fieldset><legend>Scent</legend><div class="chips" id="scents">${SCENTS.map((s, i) => `<button type="button" aria-pressed="${!i}">${esc(s)}</button>`).join('')}</div></fieldset>
  <div class="qty"><span id="ql">Quantity</span><button type="button" id="less" aria-label="One fewer">−</button><output id="n" aria-labelledby="ql">1</output><button type="button" id="plus" aria-label="One more">+</button></div>
  <div class="act"><a class="btn ink" id="now" target="_blank" rel="noopener"><svg class="i"><use href="#wa"/></svg>Order on WhatsApp</a><button class="btn line" id="add" type="button">Add to bag</button></div>
  <ul class="badges">${[0, 2, 4].map(i => `<li><img src="img/seal-${SEALS[i].icon}.webp" alt="" width="320" height="320">${esc(SEALS[i].name)}</li>`).join('')}</ul>
  <dl class="facts">${c.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}<div class="w"><dt>Lovely for</dt><dd>${esc(c.good)}</dd></div></dl></div>`;
  const glass = c.type === 'Glass', box = c.type === 'Gift boxes', d = DEEP[c.id], p = byId(d.pair);
  const burn = [['Before', glass || box ? 'Trim each wick to about 5 mm. Stand it on a flat, heatproof surface.' : 'Trim the wick to about 5 mm. Stand the candle on a plate, because the wax will run.'],
    ['While it burns', glass ? 'Let the wax melt right to the glass the first time. After that it will burn flat.' : 'Keep it away from fans and open windows, so it burns evenly on every side.'],
    ['After', glass ? 'Stop when 1 cm of wax is left. Wash the glass in warm water and use it again.' : box ? 'Let each candle cool before it goes back in the box.' : 'Blow it out gently and let it set before you move it.']];
  $('deep').innerHTML = `<section class="tint near ${d.side}" style="background:${d.set}"><img src="img/${c.id}-near.webp" alt="Close view of the ${esc(c.name)} candle, lit" width="1120" height="640" loading="lazy" style="object-position:${d.at}% 50%"><div class="r"><h2>${esc(d.title)}</h2><p>${esc(d.text)}</p></div></section>
  <section class="wax notes"><img class="edge flip" src="img/drip-edge.webp" alt="" width="2000" height="304"><div class="r"><h2>Choose how the room smells</h2><p id="noteline" aria-live="polite"></p></div><div class="notelist" id="notes" role="group" aria-label="Choose a scent">${SCENTS.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div></section>
  <section class="wax burn"><h2 class="r">Your first evening with it</h2><ol>${burn.map(b => `<li class="r"><b>${b[0]}</b>${b[1]}</li>`).join('')}</ol></section>
  <section class="tint petal pair"><div class="duo r"><a href="#candle-${c.id}" class="here">${pic(c)}</a><a href="#candle-${p.id}">${pic(p)}</a></div><div class="r"><h2>Lovely next to the ${esc(p.name.replace(/^The /, '').toLowerCase())}</h2><p>${esc(p.line)} Light them together and send both in one order.</p><div class="act"><button class="btn foil" id="both" type="button">Add both to bag</button><a class="btn thin" href="#candle-${p.id}">See it first</a></div></div></section>
  <section class="wax trust"><div class="head r"><h2>What our seal stands for</h2></div><div class="seals r">${seals()}</div></section>
  <section class="wax faq"><h2 class="r">Before you order</h2><div><details open><summary>What does it cost?</summary><p>${c.price ? `This one is ${esc(c.price)}. ` : ''}Tap Order on WhatsApp and we will send the price, the delivery cost for your pincode and the date it can reach you.</p></details><details><summary>Can I change the colour or scent?</summary><p>Often, yes. Tell us what you would like and we will say honestly if it works for this candle.</p></details><details><summary>What if it arrives damaged?</summary><p>Send us a photo on WhatsApp on the day it arrives and we will help you from there.</p></details></div></section>`;
  watch($('deep')); all('.r', $('product')).forEach(e => e.classList.add('in'));
  const scent = s => { pick.scent = s; all('button', $('scents')).concat(all('button', $('notes'))).forEach(x => x.setAttribute('aria-pressed', x.textContent === s)); $('noteline').textContent = SCENT_NOTES[s] || ''; $('bbscent').textContent = s === SCENTS[0] ? 'Scent: your suggestion' : 'Scent: ' + s.toLowerCase(); upd(); };
  const upd = () => { $('n').textContent = pick.n; $('now').href = wa(`Hello Serendipity, I'd like to order:\n\n${c.name} × ${pick.n}\nScent: ${pick.scent}\n\nPlease share the price and delivery time.`); $('bbnow').href = $('now').href; };
  $('light').onclick = () => { const on = $('shot').classList.toggle('on'); $('light').textContent = on ? 'Blow it out' : 'Light it'; };
  $('scents').onclick = e => { const b = e.target.closest('button'); if (b) scent(b.textContent); };
  $('notes').onclick = e => { const b = e.target.closest('button'); if (b) scent(b.textContent); };
  $('less').onclick = () => { pick.n = Math.max(1, pick.n - 1); upd(); }; $('plus').onclick = () => { pick.n = Math.min(99, pick.n + 1); upd(); };
  const put = (id, n) => { const o = bag.find(b => b.id === id && b.scent === pick.scent); if (o) o.n = Math.min(99, o.n + n); else bag.push({ id, scent: pick.scent, n }); };
  $('add').onclick = $('bbadd').onclick = () => { put(c.id, pick.n); saveBag(); openBag(); };
  $('both').onclick = () => { put(c.id, pick.n); put(p.id, 1); saveBag(); openBag(); };
  $('bbname').textContent = c.name; scent(SCENTS[0]);
  const k = CANDLES.indexOf(c); $('more').innerHTML = [1, 2, 3].map(i => card(CANDLES[(k + i) % CANDLES.length])).join(''); watch($('more'));
};

// ---------- bag ----------
let bag = [];
try { bag = (JSON.parse(localStorage.getItem('sd-bag')) || []).filter(b => byId(b.id) && b.n > 0); } catch (e) { bag = []; }
const V = i => $(i).value.trim();
const bagLink = () => {
  const L = ["Hello Serendipity, I'd like to order:", ''];
  bag.forEach((b, i) => L.push(`${i + 1}. ${byId(b.id).name} × ${b.n} (scent: ${b.scent.toLowerCase()})`));
  L.push(''); if ($('wrap').checked) L.push('Gift wrap: yes'); if (V('cname')) L.push('Name: ' + V('cname')); if (V('cpost')) L.push('Pincode: ' + V('cpost')); if (V('cnote')) L.push('Note: ' + V('cnote'));
  L.push('Please share the total price and delivery time.'); $('bagsend').href = wa(L.join('\n'));
};
const saveBag = () => {
  try { localStorage.setItem('sd-bag', JSON.stringify(bag)); } catch (e) { /* the bag still works for this visit */ }
  const n = bag.reduce((a, b) => a + b.n, 0); $('count').textContent = n; $('count').hidden = !n; $('bagform').hidden = !n;
  $('items').innerHTML = n ? bag.map((b, i) => { const c = byId(b.id); return `<div class="it"><img src="img/${c.id}-lit.webp" alt="" width="800" height="1000"><div><b>${esc(c.name)}</b><span>${esc(b.scent)}</span><div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="One fewer ${esc(c.name)}">−</button><output>${b.n}</output><button type="button" data-i="${i}" data-d="1" aria-label="One more ${esc(c.name)}">+</button></div></div></div>`; }).join('') : '<p class="empty">Your bag is empty. Find a candle you like and it will wait for you here.</p><a class="btn thin" href="#candles">See the candles</a>';
  bagLink();
};
$('items').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) { if (e.target.closest('a')) closeBag(); return; } const o = bag[+b.dataset.i]; o.n += +b.dataset.d; if (o.n < 1) bag.splice(+b.dataset.i, 1); saveBag(); });
$('bagform').addEventListener('input', bagLink);
let back = null;
const openBag = () => { back = document.activeElement; $('bag').hidden = $('shade').hidden = false; requestAnimationFrame(() => document.body.classList.add('bagopen')); $('bagx').focus(); };
const closeBag = () => { if ($('bag').hidden) return; document.body.classList.remove('bagopen'); setTimeout(() => { if (!document.body.classList.contains('bagopen')) $('bag').hidden = $('shade').hidden = true; }, calm ? 0 : 420); if (back && back.isConnected) back.focus(); };
$('bagbtn').onclick = openBag; $('bagx').onclick = $('shade').onclick = closeBag;
$('bag').addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = all('a[href],button,input,textarea', $('bag')).filter(x => x.offsetParent); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } });
saveBag();

// ---------- gift box ----------
let box = [];
const FIT = CANDLES.filter(c => c.id !== 'giftbox');
$('picks').innerHTML = FIT.map(c => `<button type="button" data-id="${c.id}"><img src="img/${c.id}-lit.webp" alt="" width="800" height="1000" loading="lazy"><span>${esc(c.name)}</span></button>`).join('');
const drawBox = () => {
  $('slots').innerHTML = [0, 1, 2, 3, 4].map(i => box[i] ? `<button type="button" data-i="${i}" aria-label="Take out ${esc(byId(box[i]).name)}"><img src="img/${box[i]}-lit.webp" alt="" width="800" height="1000"></button>` : '<span></span>').join('');
  $('slotsay').textContent = box.length === 5 ? 'The box is full.' : box.length ? `${box.length} in the box, room for ${5 - box.length} more.` : 'The box is empty.';
  $('picks').classList.toggle('full', box.length === 5);
  const t = {}; box.forEach(i => t[i] = (t[i] || 0) + 1);
  $('boxsend').href = wa(["Hello Serendipity, I'd like a blue satin gift box with:", '', ...(box.length ? Object.keys(t).map(i => `- ${byId(i).name} × ${t[i]}`) : ['(please help me choose)']), '', ...(V('giftnote') ? ['On the card: ' + V('giftnote')] : []), 'Please share the price and delivery time.'].join('\n'));
};
$('picks').addEventListener('click', e => { const b = e.target.closest('button'); if (b && box.length < 5) { box.push(b.dataset.id); drawBox(); } });
$('slots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { box.splice(+b.dataset.i, 1); drawBox(); } });
$('giftnote').addEventListener('input', drawBox); drawBox();
$('occlist').innerHTML = OCCASIONS.map(o => `<a target="_blank" rel="noopener" href="${esc(wa(`Hello Serendipity, I'm looking for candles for: ${o.name.toLowerCase()}. Could you suggest something?`))}"><b>${esc(o.name)}</b><span>${esc(o.text)}</span><img src="img/${o.id}-lit.webp" alt="" width="800" height="1000" loading="lazy"></a>`).join('');

// ---------- enquiry forms ----------
const bulk = () => $('bulksend').href = wa(['Hello Serendipity, I have a large order to discuss.', '', ...[['Name', 'bname'], ['Occasion', 'bocc'], ['Number of gifts', 'bqty'], ['Needed by', 'bdate'], ['Details', 'bmsg']].filter(f => V(f[1])).map(f => `${f[0]}: ${V(f[1])}`)].join('\n'));
const ask = () => $('asksend').href = wa([`Hello Serendipity${V('aname') ? `, this is ${V('aname')}` : ''}.`, `I'm writing about: ${V('atopic').toLowerCase()}`, ...(V('amsg') ? ['', V('amsg')] : [])].join('\n'));
[['bulkform', bulk], ['askform', ask]].forEach(([f, fn]) => { $(f).addEventListener('input', fn); $(f).addEventListener('submit', e => e.preventDefault()); fn(); });

// ---------- story ----------
const STEPS = [['drip', 'Melt', 'Wax is warmed slowly until it is clear and still.'], ['ribbed', 'Scent', 'Fragrance goes in once the wax has cooled a little, so it lasts.'], ['jar', 'Pour', 'A thin, steady stream, by hand, into glass or a mould.'], ['carved', 'Unmould', 'The candle rests until it is firm, then comes out in one piece.'], ['peony', 'Finish', 'Petals are shaped, edges smoothed and lettering laid on.']];
$('walk').innerHTML = STEPS.map(s => `<figure><span class="ph"><img src="img/${s[0]}-lit.webp" alt="" width="800" height="1000" loading="lazy"></span><figcaption><b>${s[1]}</b>${s[2]}</figcaption></figure>`).join('');
$('walk').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); $('walk').scrollBy({ left: d * $('walk').firstElementChild.offsetWidth, behavior: calm ? 'auto' : 'smooth' }); } });

// ---------- pages ----------
const VIEWS = all('[data-view]'); let now = null;
const NAMES = { home: 'Serendipity Candles', candles: 'Candles', gifting: 'Gifting', story: 'Our story', contact: 'Contact' };
const show = first => {
  let h = location.hash.slice(1), c = null;
  if (h.startsWith('candle-')) c = byId(h.slice(7));
  const v = c ? 'candle' : NAMES[h] ? h : 'home', key = c ? h : v;
  if (key === now) { scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
  const swap = () => {
    now = key; if (c) drawProduct(c);
    VIEWS.forEach(e => e.hidden = e.dataset.view !== v);
    document.body.dataset.page = v; document.title = v === 'home' ? NAMES.home : `${c ? c.name : NAMES[v]} | Serendipity Candles`;
    all('header nav a, #menu a').forEach(a => a.getAttribute('href') === '#' + (c ? 'candles' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    scrollTo(0, 0); if (v === 'home') { if (!first && window.heroSkip) heroSkip(); if (window.heroSize) heroSize(); }
    bar(); document.body.classList.remove('leaving');
  };
  menu(false); closeBag(); shut();
  if (first || calm) swap(); else { document.body.classList.add('leaving'); setTimeout(swap, 340); }
};
const menu = on => { $('menu').hidden = !on; $('menubtn').textContent = on ? 'Close' : 'Menu'; $('menubtn').setAttribute('aria-expanded', on); document.body.classList.toggle('menuopen', on); };
$('menubtn').onclick = () => menu($('menu').hidden); $('menu').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
const bar = () => { const b = document.body.dataset.page === 'candle' && $('add') && $('add').getBoundingClientRect().bottom < 0; $('buybar').hidden = !b; document.body.classList.toggle('buying', !!b); const p = $('pour'); document.body.classList.toggle('solid', document.body.dataset.page === 'home' ? scrollY > (p.offsetHeight - innerHeight) * .32 : document.body.dataset.page === 'candle' || scrollY > 60); };
addEventListener('scroll', bar, { passive: true }); addEventListener('hashchange', () => show(false));
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); menu(false); closeBag(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } });

// ---------- footer: a small flame lights the name, and follows the pointer ----------
$('up').onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
if (!calm && seen) {
  const sign = $('sign'); let x = .5, y = .3, tx = .5, ty = .3, free = 0, live = 0, last = 0;
  const step = n => {
    if (!live) return; const dt = Math.min(.05, (n - last) / 1000 || .016), t = n / 1000; last = n;
    if (n > free) { tx = .5 + .40 * Math.sin(t * .42); ty = .26 + .05 * Math.sin(t * 1.1); }
    const k = Math.min(1, dt * 3.2), px = x; x += (tx - x) * k; y += (ty - y) * k;
    const h = sign.offsetHeight, w = sign.querySelector('.word'), s = sign.style;
    s.setProperty('--lx', (x * 100).toFixed(2) + '%'); s.setProperty('--ly', (y * 100).toFixed(2) + '%'); s.setProperty('--wy', ((y * h - w.offsetTop) / w.offsetHeight * 100).toFixed(1) + '%');
    s.setProperty('--tilt', Math.max(-22, Math.min(22, (px - x) / dt * 42)).toFixed(1) + 'deg'); s.setProperty('--fl', (1 + .035 * Math.sin(t * 9) + .025 * Math.sin(t * 14.3)).toFixed(3));
    requestAnimationFrame(step);
  };
  sign.addEventListener('pointermove', e => { const b = sign.getBoundingClientRect(); tx = Math.min(.97, Math.max(.03, (e.clientX - b.left) / b.width)); ty = Math.min(.9, Math.max(.14, (e.clientY - b.top) / b.height)); free = performance.now() + 2600; });
  new IntersectionObserver(es => { const on = es[es.length - 1].isIntersecting; if (on && !live) { live = 1; requestAnimationFrame(step); } else if (!on) live = 0; }).observe(sign);
}

// ---------- phone and desktop preview (for reviewing the design, remove before launch) ----------
const small = () => innerWidth < 900;
const label = () => { const home = small() ? $('menu') : document.body; if ($('device').parentNode !== home) home.append($('device')); $('device').hidden = inPreview; $('device').textContent = small() ? 'Desktop view' : 'Phone view'; };
const fit = () => { const f = $('frame').firstElementChild; if (!f) return; const big = $('frame').classList.contains('wide'); if (big) { const k = innerWidth / 1280; f.style.cssText = `width:1280px;height:${(innerHeight - 60) / k}px;transform:scale(${k})`; } else f.style.cssText = ''; };
const preview = on => {
  $('stagep').hidden = !on; document.body.classList.toggle('previewing', on); $('frame').textContent = '';
  if (!on) { (small() ? $('menubtn') : $('device')).focus(); return; }
  const wide = small(), f = document.createElement('iframe'); f.name = 'sd-preview'; f.title = wide ? 'Desktop view' : 'Phone view'; f.src = 'preview.html' + (location.hash || '#home');
  $('frame').classList.toggle('wide', wide); $('pvname').textContent = f.title; $('pvx').textContent = wide ? 'Back to phone view' : 'Back to desktop view'; $('frame').append(f); fit(); $('pvx').focus();
};
$('device').onclick = () => { menu(false); preview(true); }; $('pvx').onclick = () => preview(false); addEventListener('resize', () => { label(); fit(); }); label();
addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); closeBag(); menu(false); if (!$('stagep').hidden) preview(false); } });

show(true); watch(document);
}
