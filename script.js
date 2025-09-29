
// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.style.display = expanded ? 'none' : 'flex';
  });
}

// Affiliate link builder
const ASSOC_TAG = 'YOUR-AMAZON-TAG'; // <-- replace with your actual Amazon Associates tag
function buildAmazonUrl(asin) {
  if (!asin) return '#';
  const base = `https://www.amazon.com/dp/${asin}`;
  return ASSOC_TAG ? `${base}?tag=${ASSOC_TAG}` : base;
}

document.querySelectorAll('[data-affiliate]').forEach(card => {
  const asin = card.getAttribute('data-asin');
  const buy = card.querySelector('[data-buy]');
  if (buy) buy.href = buildAmazonUrl(asin);

  // Copy title button
  const copyBtn = card.querySelector('[data-copy]');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(card.getAttribute('data-title') || document.title);
      showTooltip('Copied!');
    });
  }
});

// Tooltip helper
let tipEl;
function showTooltip(text) {
  if (!tipEl) {
    tipEl = document.createElement('div');
    tipEl.className = 'tooltip';
    document.body.appendChild(tipEl);
  }
  tipEl.textContent = text;
  tipEl.style.display = 'block';
  tipEl.style.left = (window.innerWidth/2 - tipEl.offsetWidth/2) + 'px';
  tipEl.style.top = '20px';
  setTimeout(() => tipEl.style.display = 'none', 1000);
}

// Track outbound clicks (simple)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.matches('[data-buy]')) {
    console.log('Outbound to Amazon:', a.href);
  }
});
