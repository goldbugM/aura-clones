// 1:1 mirror of the original body markup. The opaque engine finds every node by id/class,
// so structure, class names and attributes are kept exactly as in the source document.
export default function OtherspacePage() {
  return (
    <>
<a className="skip" href="#chapter-0">Skip to the experience</a>
<div id="loader" aria-hidden="true"><span className="loader-brand">OTHERSPACE<sup>®</sup></span><div className="loader-orbit"></div><div className="loader-bottom"><span>A different dimension.</span><span id="load-count">00</span></div><div className="load-track"><i></i></div></div>
<header className="site-header">
<a href="#top" className="brand" aria-label="OTHERSPACE home"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.15"><ellipse cx="24" cy="24" rx="9" ry="21"></ellipse><ellipse cx="24" cy="24" rx="9" ry="21" transform="rotate(60 24 24)"></ellipse><ellipse cx="24" cy="24" rx="9" ry="21" transform="rotate(120 24 24)"></ellipse></g></svg><span>OTHERSPACE<sup>®</sup></span></a>
<nav aria-label="Main navigation"><a href="#story" data-jump="1">Journey</a><a href="#work" data-jump="3">Selected work</a><a href="#studio" data-jump="5">The studio</a></nav>
<button className="pill magnetic brief-open">Start a project <span>↗</span></button><button className="menu-button" aria-label="Open navigation" aria-expanded="false">Menu <span>+</span></button>
</header>
<div className="mobile-menu" data_lenis_prevent={true} inert={true}><a href="#story" data-jump="1">The journey <i>01</i></a><a href="#work" data-jump="3">Selected work <i>02</i></a><a href="#studio" data-jump="5">The studio <i>03</i></a><button className="brief-open">Start a project ↗</button></div>
<main id="journey">
<div className="stage" id="top">
<canvas id="world" aria-label="Interactive orbital sculpture. Use arrow keys to rotate, R to reset." tabindex="0"></canvas>
<div className="vignette" aria-hidden="true"></div><div className="edge-wash" aria-hidden="true"></div>
<div className="stage-copy">
<section className="chapter hero active" id="chapter-0" aria-labelledby="hero-title">
<p className="eyebrow hero-eyebrow">Independent minds. Extraordinary possibilities.</p>
<h1 id="hero-title" aria-label="Make room for wonder."><span className="line"><span className="split">Make room</span></span><span className="line"><span className="split">for</span></span><span className="line italic"><span className="split">wonder.</span></span></h1>
<div className="hero-bottom"><p>We turn bold what-ifs into brands and digital<br className="desktop" /> experiences that feel a world apart.</p><a className="text-cta magnetic" href="#story" data-jump="1"><span className="round-arrow">↗</span>Enter our world</a></div>
</section>
<section className="chapter entry" id="chapter-1" aria-labelledby="entry-title" inert={true} aria-hidden="true">
<div className="chapter-kicker"><span>01 / THE SPARK</span><span>From the familiar,<br />into the extraordinary.</span></div>
<h2 id="entry-title"><span className="word">Every great</span><br /><span className="word italic">what if</span><br /><span className="word">opens a world.</span></h2>
<p className="chapter-note">Curiosity is the beginning.<br />Perspective changes everything.</p><span className="passage-label">KEEP GOING. THERE'S MORE ON THE OTHER SIDE.</span>
</section>
<section className="chapter threshold" id="chapter-2" aria-labelledby="threshold-title" inert={true} aria-hidden="true">
<p className="eyebrow">02 / A DIFFERENT DIMENSION</p><h2 className="sr-only" id="threshold-title">Beyond the expected. A new perspective.</h2><p className="threshold-caption">Beyond the <em>expected.</em></p><p className="threshold-note">A shift in perspective.<br />A whole new possibility.</p>
</section>
<section className="chapter work mono" id="chapter-3" aria-labelledby="mono-title" inert={true} aria-hidden="true">
<div className="chapter-kicker"><span>03 / SELECTED EXPLORATIONS</span><span>01 — 02</span></div>
<div className="work-copy"><p className="eyebrow">SOUND, GIVEN FORM.</p><h2 id="mono-title" className="kinetic">MONO<span className="dot">®</span></h2><p>One frequency.<br /><em>Infinite feeling.</em></p><div className="work-meta"><span>Brand world / Digital experience</span><span>Independent concept study</span></div><button className="text-cta magnetic study-open" data-study="mono"><span className="round-arrow">↗</span>Explore the study</button></div>
<span className="work-caption">FIG. 02 — RESONANCE / BRUSHED TITANIUM</span>
</section>
<section className="chapter work soma" id="chapter-4" aria-labelledby="soma-title" inert={true} aria-hidden="true">
<div className="chapter-kicker"><span>03 / SELECTED EXPLORATIONS</span><span>02 — 02</span></div>
<div className="work-copy"><p className="eyebrow">FEEL SOMETHING DIFFERENT.</p><h2 id="soma-title" className="kinetic">SOMA<span className="dot">®</span></h2><p>Soft by nature.<br /><em>Bold by design.</em></p><div className="work-meta"><span>Art direction / Interactive design</span><span>Independent concept study</span></div><button className="text-cta magnetic study-open" data-study="soma"><span className="round-arrow">↗</span>Explore the study</button></div>
<span className="work-caption">FIG. 03 — EQUILIBRIUM / GLASS & CERAMIC</span>
</section>
<section className="chapter studio" id="chapter-5" aria-labelledby="studio-title" inert={true} aria-hidden="true">
<p className="eyebrow">04 / THE STUDIO</p><h2 id="studio-title" aria-label="A little less ordinary. A lot more possible."><span className="editorial">A little less ordinary.</span><br /><span className="editorial italic">A lot more possible.</span></h2><div className="studio-copy"><p>We are an independent creative studio working at the intersection of identity, digital experience, and motion.</p><p>We follow the interesting questions. Shape the unexpected. And make room for ideas with a life of their own.</p><div className="disciplines"><span>01 / Strategy & identity</span><span>02 / Digital experiences</span><span>03 / Art direction & motion</span></div></div>
</section>
<section className="chapter finale" id="chapter-6" aria-labelledby="final-title" inert={true} aria-hidden="true">
<p className="eyebrow">05 / YOUR NEXT POSSIBILITY</p><h2 id="final-title"><span>Let's make</span><br /><em>something matter.</em></h2><button className="pill magnetic brief-open">Start a conversation <span>↗</span></button>
<div className="material-picker" role="group" aria-label="Sculpture material"><button className="swatch silver active" data-material="silver" aria-label="Platinum material" aria-pressed="true"></button><button className="swatch bronze" data-material="bronze" aria-label="Champagne material" aria-pressed="false"></button><button className="swatch pearl" data-material="pearl" aria-label="Opal material" aria-pressed="false"></button><span>Yours to explore.<small>Drag the sculpture. Change its world.</small></span></div>
<button className="hotspot" aria-label="Learn about the orbital sculpture"><span>+</span><small>The orbital</small></button>
<div className="object-note" hidden={true}><span>THE ORBITAL / 001</span><p>Three paths. One shared centre.<br />A study in how different perspectives<br />can create something together.</p><button className="note-close" aria-label="Close sculpture note">Close ↗</button></div>
</section>
</div>
<div className="type-mask" aria-hidden="true"><svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice"><defs><mask id="word-window"><rect width="1440" height="1000" fill="white"></rect><text x="720" y="590" text-anchor="middle" fill="black">WONDER</text></mask></defs><rect className="mask-fill" width="1440" height="1000" mask="url(#word-window)"></rect></svg></div>
<footer className="stage-footer"><span id="scene-caption">EXPERIMENT 001 / THE ORBITAL</span><button id="scroll-next" aria-label="Scroll to the next chapter"><span>Scroll to discover</span><i>⌄</i></button><div className="footer-end"><span id="chapter-number">01 — 05</span><button id="motion-toggle" aria-label="Pause ambient animation" aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"></path></svg></button></div></footer>
<div className="journey-progress" aria-hidden="true"><i></i></div>
<div className="cursor-label" aria-hidden="true">EXPLORE ↗</div>
</div>
</main>
<div className="page-end"><span>OTHERSPACE® / Independent by nature.</span><button data-jump="0">Back to the beginning ↑</button></div>
<dialog id="brief-dialog" aria-labelledby="brief-title"><button className="dialog-close" aria-label="Close project brief">×</button><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2 id="brief-title">What's your<br /><em>what if?</em></h2><p className="dialog-intro">Tell us what you're imagining. Create a project brief to save and share with your team.</p><form id="brief-form"><div className="field-row"><label>Your name<input name="name" autocomplete="name" required={true} placeholder="Alex Morgan" /></label><label>Email address<input type="email" name="email" autocomplete="email" required={true} placeholder="alex@studio.com" /></label></div><label>What are you imagining?<textarea name="idea" rows="3" required={true} placeholder="A new identity, an unexpected digital world…"></textarea></label><div className="field-row"><label>Project focus<select name="focus"><option>Brand & digital experience</option><option>Brand identity</option><option>Website & interactive experience</option><option>Art direction & motion</option><option>Something else entirely</option></select></label><label>Ideal timeline<select name="timeline"><option>Let's explore</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Later this year</option></select></label></div><button type="submit" className="pill">Save your brief <span>↓</span></button><p className="privacy-note">Your details stay in this browser. Saving downloads a text file; nothing is sent.</p><p id="brief-status" role="status"></p></form></dialog>
<dialog id="study-dialog" aria-labelledby="study-title"><button className="dialog-close" aria-label="Close project study">×</button><p className="eyebrow" id="study-category"></p><h2 id="study-title"></h2><p className="study-lede" id="study-lede"></p><div id="study-body"></div><button className="pill study-to-brief">Imagine your project <span>↗</span></button></dialog>
    </>
  );
}
