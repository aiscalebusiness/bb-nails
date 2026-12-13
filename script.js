// ── Config ────────────────────────────────────────────────
// Bailey's WhatsApp number: country code + number, digits only (e.g. 61412345678).
// TODO: replace this placeholder before launch.
const WHATSAPP_NUMBER = '447700900000';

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

update();
