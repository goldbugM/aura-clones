import { useEffect } from 'react';

// Port of the two document click listeners of the original page.
function handleHashClick(event) {
  const anchor = event.target.closest?.('a[href]');
  const href = anchor?.getAttribute('href');
  if (event.defaultPrevented || !href?.startsWith('#')) return;
  event.preventDefault();
  if (href.startsWith('#/') || href.startsWith('#!/')) { window.location.hash = href; return; }
  if (href === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  try {
    const id = decodeURIComponent(href.slice(1));
    const target = document.getElementById(id) || document.getElementsByName(id)[0];
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch { /* invalid fragments stay untouched */ }
}

function handleExternalClick(event) {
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
  } catch { /* leave invalid links to the browser */ }
}

export function useAnchorClicks() {
  useEffect(() => {
    const controller = new AbortController();
    document.addEventListener('click', handleHashClick, { signal: controller.signal });
    document.addEventListener('click', handleExternalClick, { capture: true, signal: controller.signal });
    return () => controller.abort();
  }, []);
}
