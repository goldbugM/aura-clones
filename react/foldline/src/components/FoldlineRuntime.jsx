import { useEffect } from 'react';

// Opaque engine stack of Fold Line: two head loaders (theme switch, font/palette loader), three.js,
// GSAP + ScrollTrigger + Lenis and the page engine, mounted as assets in the original order and never
// rewritten. The 24 text/x-fold data blocks stay inline in index.html. Everything the stack
// registers while mounted (listeners, animation frames, timers, injected nodes) is released on unmount.
// Boot order and placement follow the original document: classic scripts after the DOM exists.
const RUNTIME_SCRIPTS = ["app/head_1.js", "app/head_2.js", "engine/three.js", "engine/gsap.js", "engine/ScrollTrigger.js", "engine/lenis.js", "engine/engine.js"];

export default function FoldlineRuntime() {
  useEffect(() => {
    const proto = EventTarget.prototype;
    const origAdd = proto.addEventListener;
    const origRemove = proto.removeEventListener;
    const origRaf = window.requestAnimationFrame;
    const origCancelRaf = window.cancelAnimationFrame;
    const origSetT = window.setTimeout;
    const origClearT = window.clearTimeout;
    const origSetI = window.setInterval;
    const origClearI = window.clearInterval;
    const listeners = [];
    const frames = new Set();
    const timers = new Set();

    proto.addEventListener = function trackedAdd(type, listener, options) {
      listeners.push([this, type, listener, options]);
      return origAdd.call(this, type, listener, options);
    };
    proto.removeEventListener = function trackedRemove(type, listener, options) {
      for (let i = listeners.length - 1; i >= 0; i -= 1) {
        if (listeners[i][0] === this && listeners[i][1] === type && listeners[i][2] === listener) listeners.splice(i, 1);
      }
      return origRemove.call(this, type, listener, options);
    };
    window.requestAnimationFrame = (cb) => {
      const id = origRaf.call(window, cb);
      frames.add(id);
      if (frames.size > 500) frames.delete(frames.values().next().value);
      return id;
    };
    window.setTimeout = (...args) => { const id = origSetT.apply(window, args); timers.add(['t', id]); return id; };
    window.setInterval = (...args) => { const id = origSetI.apply(window, args); timers.add(['i', id]); return id; };

    const root = document.getElementById('root');
    const injected = new Set();
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === 1 && node !== root && !root.contains(node)) injected.add(node);
        }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    for (const src of RUNTIME_SCRIPTS) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // preserve the original execution order (three.js before the engine)
      document.body.appendChild(script);
      injected.add(script);
    }

    return () => {
      observer.disconnect();
      for (const node of injected) if (node.parentNode) node.parentNode.removeChild(node);
      for (const [target, type, listener, options] of listeners) origRemove.call(target, type, listener, options);
      for (const id of frames) origCancelRaf.call(window, id);
      for (const [kind, id] of timers) (kind === 't' ? origClearT : origClearI).call(window, id);
      proto.addEventListener = origAdd;
      proto.removeEventListener = origRemove;
      window.requestAnimationFrame = origRaf;
      window.setTimeout = origSetT;
      window.setInterval = origSetI;
    };
  }, []);
  return null;
}
