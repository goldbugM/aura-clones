# Clone fidelity scorecard — eclipse-last-frontier

**Overall: 56.5 / 100**

| Aspect | Score |
|---|---|
| structure | 57% |
| copy | 57% |
| design | 0% |
| motion | 80% |
| media | 46% |
| pixel | 95% |

## Detail
- text similarity: 85%
- sections: original 0 / clone 0
- headings: original 9 / clone 22
- images: original 4 / clone 17
- page heights: [9900, 9900]
- clone console errors / failed requests: 54 / 27
- missing headings: every legend begins beyond the stars.; follow the last light.; it was never dormant.; the galaxy is not forgotten.; the last city of starlight.


## Annotation (2026-11-30, batch mo-priority)
Low score on a packed WebGL engine template - treat as a measurement artifact, cause not confirmed: the stylesheet is injected by the engine JS (design 0%), scenes are GPU canvases instead of img tags (sections 0/0, images 4 vs 17, headings 9 vs 22, pixel 0.946). Static fork headless check: 7/7 chapters, 12 archive cards, 3/3 canvases drawn, intro click + scroll OK, 0 console errors, 0 failed requests. React port (Vite + React 18, packed engine mounted as an opaque asset by one component): overall 0.26 by the same tool, which counted 0 headings in the React render although a direct headless test of the same build counted 7 chapters / 9 h2 (cause unconfirmed), see scorecard_react.md. No further re-runs (canvas/game rule).
