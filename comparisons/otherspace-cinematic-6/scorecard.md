# Clone fidelity scorecard — otherspace-cinematic-6

**Overall: 83.6 / 100**

| Aspect | Score |
|---|---|
| structure | 82% |
| copy | 85% |
| design | 45% |
| motion | 100% |
| media | 100% |
| pixel | 96% |

## Detail
- text similarity: 98%
- sections: original 7 / clone 7
- headings: original 15 / clone 15
- images: original 0 / clone 0
- page heights: [9100, 9100]
- clone console errors / failed requests: 2 / 1
- missing headings: mono ®; soma ®

## Annotation (2026-11-30)
- Opaque-engine template (three.js orbital sculpture + GSAP/ScrollTrigger/Lenis). The engine needs about 13-15 s under headless software rendering to leave its loader; compare.py waits a fixed 6 s before scrolling and capturing.
- The 2 console errors / 1 failed request above were recorded during that loading phase; a loader-wait test of the same fork ended with 0 console errors and 0 failed/external requests (7 sections, 18 buttons, 2 dialogs, canvas 1440x900, scrollHeight 9100).
- `mono ®` / `soma ®` are listed as missing only because of heading normalisation; both headlines are present in the page.
- Design sub-score 45%: cause not verified. A rerun with a 20 s wait returned the same 0.836.
- Media: the original page has no img/video elements; its only image slot is a 1254x1254 stone canvas texture, which was AI-regenerated. 3D geometry is built procedurally by the original engine and was kept.
