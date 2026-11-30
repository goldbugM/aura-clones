document.addEventListener('click', event => {
if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
const anchor = event.target.closest?.('a[href]');
if (!anchor || anchor.hasAttribute('download')) return;
const target = anchor.getAttribute('target')?.toLowerCase();
if (target && target !== '_self' && target !== '_top') return;
try {
const destination = new URL(anchor.href, document.baseURI);
const base = new URL(document.baseURI);
if (!['http:', 'https:'].includes(destination.protocol) || destination.origin === base.origin) return;
event.preventDefault();
window.open(destination.href, '_blank', 'noopener,noreferrer');
} catch { /* Leave invalid links to the browser. */ }
}, true);