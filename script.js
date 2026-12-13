// ── Config ────────────────────────────────────────────────
// Bailey's WhatsApp number: country code + number, digits only (e.g. 61412345678).
// Bailey's real number (0493 701 807).
const WHATSAPP_NUMBER = '61493701807';

const LOOKS = ['Pink confetti', 'Polka tips', 'Baby blue', 'Heart throb', 'Classic French', 'French + dots', 'Butter yellow', 'Choc & pink'];
const FEATURES = [
  'Full nail extensions rather than just nail polish.',
  'No traditional acrylic powder or liquid required.',
  'Customisable length, shape, colour and designs.',
  'Typically lasts two to four weeks when correctly applied.',
  'Inspiration photos can be used to recreate specific nail designs.',
  'Generally lightweight and natural-looking.'
];
const STEPS = [
  'Prepare the natural nails.',
  'Select the correct size and shape of full-cover gel nail tips.',
  'Apply a special gel adhesive.',
  'Attach the nail extensions to the natural nails.',
  'Cure the adhesive under a UV/LED nail lamp.',
  'Apply a base coat if required.',
  'Apply gel colour, nail art and customised designs.',
  'Finish with a protective top coat and cure.'
];

// ── Render ────────────────────────────────────────────────
let picked = null;
const $ = (id) => document.getElementById(id);
const num = WHATSAPP_NUMBER.replace(/\D/g, '');

function waLink() {
  const msg = picked
    ? `Hi Bailey! I'd love the "${picked}" Gel-X look 💅 When are you free?`
    : `Hi Bailey! I'd love to book Gel-X nails 💅 When are you free?`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

function update() {
  const sel = $('lookSelect');
  if (sel) { if (picked) sel.value = picked; else if (LOOKS.includes(sel.value)) sel.value = ''; }
  document.querySelectorAll('.wa-link').forEach((a) => { a.href = waLink(); });
  $('ctaTitle').textContent = picked ? `Book "${picked}"` : 'Book with Bailey';
  $('ctaSub').textContent = picked ? 'Your pick gets added to the message' : '$35 · I come to you on the Northern Beaches';
  document.querySelectorAll('.look').forEach((b) => {
    const on = b.dataset.name === picked;
    b.setAttribute('aria-pressed', on);
    b.querySelector('.tick').textContent = on ? 'PICKED' : '';
  });
}

LOOKS.forEach((name, i) => {
  const b = document.createElement('button');
  b.className = 'look';
  b.type = 'button';
  b.dataset.name = name;
  b.setAttribute('aria-pressed', 'false');
  b.innerHTML = `<div class="frame"><img src="images/n${i + 1}.jpg" alt="${name} nails" loading="lazy"></div>
    <div class="meta"><span class="name">${name}</span><span class="tick"></span></div>`;
  b.addEventListener('click', () => { picked = picked === name ? null : name; update(); });
  $('rail').appendChild(b);
});

FEATURES.forEach((f) => { const s = document.createElement('span'); s.textContent = f; $('features').appendChild(s); });
STEPS.forEach((t, i) => {
  const d = document.createElement('div');
  d.className = 'step';
  d.innerHTML = `<b>${i + 1}</b><span></span>`;
  d.lastChild.textContent = t;
  $('steps').appendChild(d);
});

// ── Booking form ──────────────────────────────────────────
const sel = $('lookSelect');
sel.innerHTML = '<option value="">Choose a look…</option>' +
  LOOKS.map((l) => `<option>${l}</option>`).join('') +
  '<option>Something custom (I\'ll send an inspo pic)</option>';
sel.addEventListener('change', () => { picked = LOOKS.includes(sel.value) ? sel.value : null; update(); });

$('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, err = $('formErr');
  const v = (n) => f.elements[n].value.trim();
  const bad = [];
  if (v('name').length < 2) bad.push('name');
  if (v('phone').replace(/\D/g, '').length < 8) bad.push('phone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) bad.push('email');
  if (!v('look')) bad.push('look');
  ['name', 'phone', 'email', 'look'].forEach((n) => f.elements[n].classList.toggle('bad', bad.includes(n)));
  if (bad.length) {
    err.hidden = false;
    err.textContent = 'Please check: ' + bad.map((b) => ({ name: 'your name', phone: 'a phone number', email: 'a valid email', look: 'the look you want' }[b])).join(', ') + '.';
    f.elements[bad[0]].focus();
    return;
  }
  err.hidden = true;
  const msg = `Hi Bailey! I'd like to book Gel-X nails 💅\n\nName: ${v('name')}\nPhone: ${v('phone')}\nEmail: ${v('email')}\nLook: ${v('look')}\n\nWhen are you free?`;
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

// ── Share buttons ─────────────────────────────────────────
const SHARE_TEXT = 'Nails by Bailey: Gel-X nails, $35 full set, mobile on the Northern Beaches 💅';
const shareUrl = () => location.href.split('#')[0];
const enc = encodeURIComponent;
const NETS = {
  whatsapp: () => `https://wa.me/?text=${enc(SHARE_TEXT + ' ' + shareUrl())}`,
  facebook: () => `https://www.facebook.com/sharer/sharer.php?u=${enc(shareUrl())}`,
  x: () => `https://twitter.com/intent/tweet?text=${enc(SHARE_TEXT)}&url=${enc(shareUrl())}`
};
document.querySelectorAll('#shareRow a[data-net]').forEach((a) => {
  a.href = NETS[a.dataset.net]();
});
document.querySelector('#shareRow [data-net="instagram"]').addEventListener('click', async () => {
  const note = $('shareNote');
  const show = (t) => { note.hidden = false; note.textContent = t; };
  // Instagram has no web share link, so use the phone's share sheet when there is one.
  if (navigator.share) {
    try { await navigator.share({ title: 'Nails by Bailey', text: SHARE_TEXT, url: shareUrl() }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(shareUrl()); show('Link copied. Paste it into your Instagram story, post or DM.'); }
  catch (e) { show('Copy this link to share on Instagram: ' + shareUrl()); }
  window.open('https://www.instagram.com/', '_blank', 'noopener');
});

// Show the small header logo once the big hero logo has scrolled away.
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => $('logoSm').classList.toggle('show', !e.isIntersecting), { threshold: 0.05 })
    .observe($('logoHero'));
} else { $('logoSm').classList.add('show'); }

update();
