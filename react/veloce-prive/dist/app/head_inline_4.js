document.addEventListener('click', event => {
const anchor = event.target.closest?.('a[href]');
const href = anchor?.getAttribute('href');
if (event.defaultPrevented || !href?.startsWith('#')) return;
event.preventDefault();
// Hash routers need a real hashchange in this frame. Letting the anchor
// navigate normally would resolve against the parent URL of srcdoc.
if (href.startsWith('#/') || href.startsWith('#!/')) {
window.location.hash = href;
return;
}
if (href === '#') { window.scrollTo({top: 0, behavior: 'smooth'}); return; }
try {
const id = decodeURIComponent(href.slice(1));
const target = document.getElementById(id) || document.getElementsByName(id)[0];
target?.scrollIntoView({behavior: 'smooth', block: 'start'});
} catch { /* Invalid fragments remain in the saved document. */ }
});