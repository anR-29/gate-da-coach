// Markdown + KaTeX rendering and small DOM helpers.

const MATH = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

// Math is pulled out before Markdown so `_` and `*` inside LaTeX survive.
export function md(src, inline = false) {
  if (!src) return '';
  const math = [];
  const text = String(src).replace(MATH, (m) => `@@M${math.push(m) - 1}@@`);
  let html = inline ? window.marked.parseInline(text) : window.marked.parse(text);
  // The same labelled, numbered shortcut appears in lessons and in answer feedback.
  html = html.replaceAll('<p><strong>With less work</strong></p>', '<p class="quick-label"><strong>With less work</strong></p>');
  html = html.replace(/@@M(\d+)@@/g, (_, i) => esc(math[Number(i)]));
  // lesson figures stay readable on a phone: a wide figure scrolls sideways (see .fig in the
  // CSS) instead of shrinking below 80% of the size its labels were drawn for
  html = html.replace(/(<figure class="fig">\s*<svg)( viewBox="[-\d.]+ [-\d.]+ ([\d.]+) )/g,
    (m, open, box, w) => `${open} style="min-width:${Math.round(w * 0.8)}px"${box}`);
  return html;
}

// The dashboard, day lists and many practice questions contain no maths. Only fetch
// the renderer on the first formula; a slow CDN must not block the rest of the UI.
const mathBase = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/';
const assets = new Map();
function mathAsset(file, css = false) {
  if (!assets.has(file)) assets.set(file, new Promise((resolve, reject) => {
    const tag = document.createElement(css ? 'link' : 'script');
    if (css) { tag.rel = 'stylesheet'; tag.href = mathBase + file; }
    else tag.src = mathBase + file;
    tag.onload = resolve;
    tag.onerror = () => { tag.remove(); assets.delete(file); reject(new Error(file)); };
    document.head.appendChild(tag);
  }));
  return assets.get(file);
}

const waiting = new WeakSet();
export async function typeset(el) {
  if (!el.textContent.includes('$') || waiting.has(el)) return;
  // The separate question-review tool may already supply the renderer.
  if (!window.renderMathInElement || assets.size) {
    waiting.add(el);
    try {
      await Promise.all([mathAsset('katex.min.css', true),
        mathAsset('katex.min.js').then(() => mathAsset('contrib/auto-render.min.js'))]);
    } catch { return; } finally { waiting.delete(el); }
    if (!el.isConnected) return;
  }
  window.renderMathInElement(el, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
    ],
    throwOnError: false,
  });
}

export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

const dayFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export function fmtDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? '—' : dayFormat.format(date);
}

export function pct(a, b) {
  return b ? Math.round((100 * a) / b) + '%' : '—';
}
