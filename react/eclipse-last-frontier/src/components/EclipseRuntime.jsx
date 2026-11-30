import { useEffect } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import runtimeUrl from '../assets/eclipse-runtime.js?url';

// The original page loads three, gsap and ScrollTrigger as classic scripts; the packed
// ECLIPSE engine reads them as globals. Expose the npm builds the same way.
window.THREE = THREE;
window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;

// Opaque engine bundle (three.js scenes, parallax rigs, GSAP timelines) with the regenerated
// media map. It is mounted as an asset and never rewritten. Everything it registers while
// mounted (listeners, animation frames, timers, injected nodes) is released on unmount.
export default function EclipseRuntime() {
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

    // The engine's first IIFE swaps its full stylesheet for the page's critical <style id="eclipse-critical">
    // and removes that node unconditionally; provide the placeholder so the boot cannot throw.
    const critical = document.createElement('style');
    critical.id = 'eclipse-critical';
    document.head.appendChild(critical);
    injected.add(critical);

    const script = document.createElement('script');
    script.src = runtimeUrl;
    document.body.appendChild(script);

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
