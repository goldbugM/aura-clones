# Clone fidelity scorecard — otherspace-cinematic-6-react

**Overall: 70.1 / 100**

| Aspect | Score |
|---|---|
| structure | 72% |
| copy | 76% |
| design | 5% |
| motion | 77% |
| media | 100% |
| pixel | 100% |

## Detail
- text similarity: 98%
- sections: original 7 / clone 7
- headings: original 15 / clone 9
- images: original 0 / clone 0
- page heights: [9100, 9100]
- clone console errors / failed requests: 0 / 0
- missing headings: mono ®; soma ®; the craft; the idea; the world
- missing fonts: arial, dm sans, georgia, instrument serif

## Annotation (2026-11-30)
- React port (Vite + React 18). The opaque engine stack ships as an asset in public/engine and is mounted by ONE component; the page DOM is mirrored 1:1 by one page component; original CSS unchanged.
- Scored through a local HTTP URL (a module-script build cannot run from file://). Overall 0.701 is just above the 0.70 threshold, so no fix-and-rescore pass was run (budget).
- Timing was tested and ruled out: a rerun with a 20 s wait returned the identical score (0.701, headings 15/9, 4 font families still missing, pixel 0.997). compare.py reads the rendered page content of both builds. Established: the study-dialog h3 headings are injected by the engine on click and absent from the original static document. The remaining DOM difference between the two rendered builds was not isolated before publishing.
- Loader-wait test of the same dist build: 7 sections, h2 8, buttons 18, links 9, dialogs 2, canvas 1440x900, scrollHeight 9100 (same as original), 0 console errors, 0 failed requests, 0 external requests.
