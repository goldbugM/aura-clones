# veloce-prive - scorecard annotation (batch mo-priority, 2026-11-30)

- Static fork vs extracted original: overall 0.781 (structure 1.0 / copy 1.0 / design 0.075 / motion 0.686 / media 1.0 / pixel None).
- React build vs the same original: overall 0.648 (structure 0.85 / copy 0.565 / design 0.075 / motion 0.666 / media 1.0 / pixel None); see scorecard_react.md / metrics_react.json.
- Headless loader-wait test (25 s settle, then scroll): fork - 6 articles, 9 h2, 23 buttons, 1 of 1 canvases drawn, 0 console errors, 0 failed requests; React - 6 articles, 9 h2, 23 buttons, 1 of 1 canvases drawn, 0 console errors, 0 failed requests.
- The React score 0.648 is BELOW the 0.70 threshold (annotated score for a WebGL canvas template, not repeated re-runs). Sections 10 of 10, page heights [17650, 17650], 0 console errors and 0 failed requests in that render; the copy sub-score is 0.565. Cause of the lower copy sub-score not verified.
- The compare render of the clone logged 2 console errors and 1 failed requests; the loader-wait test above is the stricter check because this engine needs a long settle time.
- The design sub-score is low for both builds. Both ship the original CSS and fonts; the original document markup itself holds a single colour token and links its stylesheet and fonts externally. Cause of the low sub-score not verified.
- Media: the original DOM has no <img> elements. The 5 inventory images are platform img-fallback references that never render; all 5 were AI-regenerated anyway (clones/veloce-prive/media, unused by the page).
- Car models (6 GLB files): 2 content emissive maps AI-regenerated and re-embedded, 23 unreferenced embedded originals stripped, 16 normal/roughness data maps kept byte-identical by design (data, not content imagery). 3D geometry is original: it cannot be generated with the available tools.
- React port: the engine bundle (three.js + GSAP + Lenis) ships as an opaque asset mounted by ONE component with full cleanup on unmount; the DOM is mirrored 1:1 by VelocePage (7 components); the two document-level click listeners ship as the original classic scripts; original CSS unchanged in src/styles.
