/**
 * Browser-side cart + checkout state (localStorage) and the price catalogue.
 * The server recomputes every price at checkout, so this is for display only.
 */
import { api } from './api.js';

const CART = 'lg_cart';
const CHECKOUT = 'lg_checkout';
const CATALOG = 'lg_catalog2';
const LAST = 'lg_last_order';

const ph = (n) => `/assets/photos/${n}.jpg`;
export const DEFAULT_CATALOG = {
  products: [
    { slug: 'bar-necklace', name: 'Bar Necklace', price: 44, group: 'jewelry', category: 'necklaces', glyph: 'bar', finishes: ['Gold', 'Silver'], images: [{ url: ph('necklace-bar-gold'), finish: 'Gold' }, { url: ph('necklace-bar-silver'), finish: 'Silver' }] },
    { slug: 'disc-necklace', name: 'Disc Necklace', price: 46, group: 'jewelry', category: 'necklaces', glyph: 'necklace', finishes: ['Gold', 'Silver'], images: [{ url: ph('necklace-disc-gold'), finish: 'Gold' }, { url: ph('necklace-disc-silver'), finish: 'Silver' }] },
    { slug: 'sideways-cross-necklace', name: 'Sideways Cross Necklace', price: 46, group: 'jewelry', category: 'necklaces', glyph: 'sidecross', finishes: ['Gold', 'Silver'], images: [{ url: ph('necklace-cross-gold'), finish: 'Gold' }, { url: ph('necklace-cross-silver'), finish: 'Silver' }] },
    { slug: 'cross-pendant-necklace', name: 'Cross Pendant Necklace', price: 48, group: 'jewelry', category: 'necklaces', glyph: 'cross', finishes: ['Gold', 'Silver'], images: [{ url: ph('pendant-cross-gold'), finish: 'Gold' }, { url: ph('pendant-cross-silver'), finish: 'Silver' }] },
    { slug: 'bar-bracelet', name: 'Bar Slider Bracelet', price: 38, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold', 'Silver'], images: [{ url: ph('bracelet-slider-gold'), finish: 'Gold' }, { url: ph('bracelet-slider-silver'), finish: 'Silver' }] },
    { slug: 'curb-bar-bracelet', name: 'Slim Curb Bar Bracelet', price: 40, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold', 'Silver'], images: [{ url: ph('bracelet-curb-gold'), finish: 'Gold' }, { url: ph('bracelet-curb-silver'), finish: 'Silver' }] },
    { slug: 'extender-curb-bracelet', name: 'Curb Bracelet with Extender', price: 42, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold'], images: [{ url: ph('bracelet-extender-gold'), finish: 'Gold' }] },
    { slug: 'id-bracelet', name: 'Wide ID Bracelet', price: 44, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Silver'], images: [{ url: ph('bracelet-id-silver'), finish: 'Silver' }] },
    { slug: 'twist-ring', name: 'Twist Ring', price: 34, group: 'jewelry', category: 'rings', glyph: 'ring', finishes: ['Gold', 'Silver'], images: [{ url: ph('ring-twist-gold'), finish: 'Gold' }, { url: ph('ring-twist-silver'), finish: 'Silver' }] },
    { slug: 'dog-tag', name: 'Bone Dog Tag', price: 42, group: 'jewelry', category: 'dog-tags', glyph: 'bone', finishes: ['Gold', 'Silver'], images: [{ url: ph('dogtag-bone-gold'), finish: 'Gold' }, { url: ph('dogtag-bone-silver'), finish: 'Silver' }] },
    { slug: 'leather-luggage-tag', name: 'Leather Luggage Tag', price: 32, group: 'leather', category: 'luggage-tags', glyph: 'luggagetag', finishes: ['Brown', 'White'], images: [{ url: ph('luggage-tag-brown'), finish: 'Brown' }, { url: ph('luggage-tag-white'), finish: 'White' }] },
    { slug: 'keychain', name: 'Leather Keychain', price: 28, group: 'leather', category: 'keychains', glyph: 'keychain', finishes: ['White'], images: [{ url: ph('keychain-white'), finish: 'White' }] },
  ],
  pricing: { shippingFlat: 8, freeShippingOver: 100, giftWrap: 5, taxRate: 0.0825 },
};

/** The photo to show for a finish (falls back to the first photo; '' when the piece has none). */
export const imageFor = (p, finish) => {
  const imgs = (p && p.images) || [];
  const hit = finish && imgs.find((i) => i.finish === finish);
  return ((hit || imgs.find((i) => !i.finish) || imgs[0]) || {}).url || '';
};

export const CATEGORY_LABELS = { necklaces: 'Necklaces', bracelets: 'Bracelets', rings: 'Rings', 'luggage-tags': 'Luggage Tags', keychains: 'Keychains', 'dog-tags': 'Dog Tags', 'claw-clips': 'Claw Clips', 'compact-mirrors': 'Compact Mirrors' };
export const categoryLabel = (c) => CATEGORY_LABELS[c] || String(c || '').replace(/-/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase());

const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

export const slugOf = (name) => String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const money = (n) => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

let memo = null;
export const getCatalog = () => memo || (memo = get(CATALOG, DEFAULT_CATALOG));
export async function refreshCatalog() {
  try {
    const data = await api('/products');
    if (data && Array.isArray(data.products) && data.products.length) {
      memo = { products: data.products.map((p) => ({ slug: p.slug, name: p.name, price: p.price, group: p.group || 'jewelry', category: p.category, glyph: p.glyph, finishes: p.finishes || [], specs: p.specs || [], description: p.description || '', images: (p.images || []).map((i) => ({ url: i.url, finish: i.finish || '' })) })), pricing: data.pricing || DEFAULT_CATALOG.pricing };
      set(CATALOG, memo);
    }
  } catch { /* offline: keep defaults */ }
  return getCatalog();
}
export const unitPrice = (slug) => (getCatalog().products.find((p) => p.slug === slug) || { price: 0 }).price;

/* ---------- cart ---------- */
export const getCart = () => get(CART, []);
export const saveCart = (items) => set(CART, items);
export function addToCart(item) {
  const cart = getCart();
  const same = cart.find((i) => i.slug === item.slug && i.text === item.text && i.date === item.date && i.icon === item.icon && i.font === item.font && (i.finish || '') === (item.finish || ''));
  if (same) same.qty += 1; else cart.push({ id: Date.now() + Math.floor(Math.random() * 1000), qty: 1, ...item });
  saveCart(cart);
}
export const changeQty = (id, delta) => saveCart(getCart().map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
export const removeFromCart = (id) => saveCart(getCart().filter((i) => i.id !== id));
export const clearCart = () => { try { localStorage.removeItem(CART); localStorage.removeItem(CHECKOUT); } catch { /* ignore */ } };
export const cartCount = () => getCart().reduce((a, i) => a + i.qty, 0);

/* ---------- checkout choices (delivery, gift wrap, contact + address) ---------- */
export const getCheckout = () => get(CHECKOUT, {});
export const saveCheckout = (patch) => set(CHECKOUT, { ...getCheckout(), ...patch });

export function totals({ ship = true, wrap = false } = {}) {
  const { pricing } = getCatalog();
  const cart = getCart();
  const subtotal = cart.reduce((a, i) => a + unitPrice(i.slug) * i.qty, 0);
  const wrapFee = wrap ? pricing.giftWrap : 0;
  const shipping = !ship || subtotal === 0 || subtotal >= pricing.freeShippingOver ? 0 : pricing.shippingFlat;
  const tax = Math.round((subtotal + wrapFee) * pricing.taxRate * 100) / 100;
  const total = Math.round((subtotal + wrapFee + shipping + tax) * 100) / 100;
  return { subtotal, wrap: wrapFee, shipping, tax, total, count: cartCount() };
}

/* ---------- last placed order (for the confirmation page) ---------- */
export const saveLastOrder = (o) => set(LAST, o);
export const getLastOrder = () => get(LAST, null);

export const FONT_LABELS = { script: 'Script', classic: 'Classic', modern: 'Modern' };
export const ICON_LABELS = { heart: 'Heart', cross: 'Cross', star: 'Star', none: 'No symbol' };
