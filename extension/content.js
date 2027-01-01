// wishwork browser extension: on product pages, adds a wishwork button next to the store's cart or bag icon.
(() => {
  if (window.__wishwork) return;
  window.__wishwork = true;

  const CART = /\b(cart|bag|basket|shopping[-_ ]?bag|minicart|checkout)\b/i;
  const NOT_CART = /(add[-_ ]?to|wishlist|wish list|favorite|favourite|save for later|handbag|bags?\/|category|collection)/i;

  function isProductPage() {
    if (document.querySelector('meta[property="product:price:amount"],meta[property="og:price:amount"],[itemtype*="schema.org/Product" i]')) return true;
    const og = document.querySelector('meta[property="og:type"]');
    if (og && /product/i.test(og.content || '')) return true;
    for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
      if (/"@type"\s*:\s*\[?\s*"(Product|ProductGroup|IndividualProduct)"/i.test(s.textContent || '')) return true;
    }
    return false;
  }

  function findCart() {
    let best = null, bestScore = -Infinity;
    for (const el of document.querySelectorAll('a,button,[role="button"]')) {
      const label = [el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('href'), el.id,
        typeof el.className === 'string' ? el.className : '', el.getAttribute('data-testid'), el.getAttribute('data-test'),
        (el.textContent || '').trim().slice(0, 24)].filter(Boolean).join(' ');
      if (!CART.test(label) || NOT_CART.test(label)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 12 || r.top > 220 || r.bottom < 0) continue;
      const score = r.left - r.top * 2;
      if (score > bestScore) { best = el; bestScore = score; }
    }
    return best;
  }

  const ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#d4b77e" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l6.5 8.5-6.5 8.5-6.5-8.5z"/></svg>';

  function makeButton(floating) {
    const host = document.createElement('wishwork-add');
    host.style.cssText = floating
      ? 'position:fixed;right:18px;bottom:18px;z-index:2147483646;display:block'
      : 'display:inline-flex;align-items:center;margin:0 8px;vertical-align:middle;position:relative;z-index:2147483646';
    const root = host.attachShadow({ mode: 'closed' });
    root.innerHTML = `<style>
      button{all:initial;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;height:${floating ? 46 : 34}px;padding:0 ${floating ? 18 : 12}px;border-radius:999px;
        background:#3a2b2b;color:#fff;font:800 ${floating ? 15 : 13}px/1 Nunito,ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.01em;cursor:pointer;
        box-shadow:0 8px 22px -12px rgba(40,25,20,.7);white-space:nowrap;transition:transform .15s}
      button:hover{transform:translateY(-1px)} button:focus-visible{outline:2px solid #d4b77e;outline-offset:2px}
      b{font-weight:800}
    </style><button type="button" title="Add this to your wishwork board">${ICON}<b>${floating ? 'Add to wishwork' : 'wishwork'}</b></button>`;
    root.querySelector('button').addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      chrome.runtime.sendMessage({ type: 'wishwork-add', url: location.href });
    });
    return host;
  }

  let placed = null;
  function place() {
    const product = isProductPage();
    if (!product) { if (placed) { placed.remove(); placed = null; } return; }
    if (placed && placed.isConnected && !placed.dataset.floating) return;
    const cart = findCart();
    if (cart && cart.parentElement) {
      if (placed) placed.remove();
      placed = makeButton(false);
      cart.parentElement.insertBefore(placed, cart);
    } else if (!placed || !placed.isConnected) {
      placed = makeButton(true);
      placed.dataset.floating = '1';
      document.documentElement.appendChild(placed);
    }
  }

  let lastUrl = location.href;
  place();
  setInterval(() => {
    if (location.href !== lastUrl) { lastUrl = location.href; if (placed) { placed.remove(); placed = null; } }
    place();
  }, 1500);
})();
