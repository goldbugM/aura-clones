# horizon-zero - scorecard annotation (2026-11-30)

Template class: wrapper site. The public URL serves a small React shell that writes the real page into an iframe srcdoc (4.1 MB single-file build with an inline three.js/WebGL game engine). The scene is a nested document; only an audit that reads the iframe contentDocument sees it.

## Scores

| Build | compare.py | Scene-level audit (iframe contentDocument, local HTTP) |
|---|---|---|
| static fork (scene document served directly) | 0.996 (re-scored after the backdrop swap: structure 1.0, copy 0.998, design 1.0, pixel 0.973) | structure 1.0, copy 1.0, design 1.0 in both audits (3/3 font families, 65/65 colours) |
| React port (shell + scene in iframe) | 0.386 (structure 0, copy 0.005, sections [7, 0], height [7752, 900]); measured before the backdrop swap and not re-run | structure 1.0, design 1.0; copy 1.0 in the first audit, 0.972 in the second |

## Why the React compare.py score is a measurement artefact

compare.py reads the top-level page. On the React port the top level is the shell whose whole content is the iframe attribute, so the tool finds 0 sections and a 900 px page. Established facts:

- The document the React shell writes into the iframe is byte-identical to the static fork's index.html (same MD5 prefix 57a9b44cc5; checked before and after the backdrop swap - srcdoc_equality.json). That document is what scored 0.996.
- Control run: compare.py with the ORIGINAL project's own shell as original and the React port as clone scores 0.98 (control-shell-vs-react/): both sides render as the shell, so the tool compares like with like.
- Scene-level audits of original mirror, fork and React: same 20 headings, same 7 sections / 9 articles / 13 h2 / 33 buttons / 4 dialogs, same scrollHeight 7752, same canvas count, 0 console errors, 0 failed requests.
- The 0.972 copy value of the React port in the second audit: the text differences against the original are the loading-screen text (still present in the React scene at the 14 s sampling moment) and a live telemetry counter. Two other runs showed the React hero after 14 s and 16 s; the loading-screen exit time was not measured systematically.

## Kept from the original

- 3D ship/asteroid geometry and all engine code: the scene is an opaque engine bundle mounted as-is. The React app is the original project's shell ported to Vite + React 18; one component owns the iframe (cleanup on unmount is written but was not tested separately). The engine was not rewritten.
- Google Fonts are still loaded from Google's CDN by the scene document (same as the original).

## AI-regenerated media

10/10 slots (planet map, 3 sector artworks, gameplay still, 3 seamless textures, 2 space backdrops), post-processed to the exact original pixel sizes; all byte-different from the originals. The two space backdrops were generated a second time after a visual check of the originals showed that the first prompts had missed their subject (a dark planet with an orange rim glow behind the hero headline).
