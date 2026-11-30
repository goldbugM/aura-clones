# Clone fidelity scorecard — kveld-showroom

**Overall: 79.0 / 100**

| Aspect | Score |
|---|---|
| structure | 81% |
| copy | 89% |
| design | 37% |
| motion | 92% |
| media | 100% |
| pixel | 81% |

## Detail
- text similarity: 90%
- sections: original 4 / clone 3
- headings: original 16 / clone 14
- images: original 8 / clone 8
- page heights: [27540, 22500]
- clone console errors / failed requests: 395 / 10
- missing headings: floe takes twelve weeks .; six in a line, ours alone.
- missing fonts: apple color emoji, consolas, courier new, liberation mono, menlo, monaco, noto color emoji, segoe ui emoji, segoe ui symbol, sfmono-regular, ui-monospace, ui-sans-serif



## Annotation (2026-11-30, batch mo-priority)
Static fork 0.79 and React port 0.857 by compare.py, both against the extracted original over local HTTP; a first static run via file:// gave 0.483. 
- compare.py scrolls a few seconds after load while this engine is still initialising (loader exit observed at 67-112 s on the original and at 92-96 s on the clone under software WebGL). Its static capture therefore shows the fork before the pinned workshop chapter exists: sections 3 vs 4, height 22500 vs 27540.
- In a separate test that waits for the loader to exit, the fork and the React build show the same blocks as the original (room, workshop, guitars, order, visit) at height 27540, with 8/8 images, 4 canvases, 0 console errors and 0 failed requests.
- Design 0.37 static / 0.30 React: cause not verified (the tool reads colour tokens and font families from the static HTML).
- Scrolling the clone during init produced several hundred SVG attribute NaN console errors; this was not checked on the original. With the loader wait there are none.
- React port: Vite + React 18, the engine bundle is shipped as an opaque asset mounted by one component (not rewritten). file:// loading cannot run module scripts, so the React score needs an HTTP URL (0.103 via file://).
No further re-runs (canvas/WebGL rule).

