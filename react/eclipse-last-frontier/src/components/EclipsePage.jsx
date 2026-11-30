function SkipLink() {
  return (
        <a className={"skip-link"} href={"#chapter-nav"}>
          {"Skip to chapter navigation"}
        </a>
  );
}

function Cinema() {
  return (
        <div id={"cinema"} aria-hidden={"true"}>
          {"\n  "}
          <div id={"star-backdrop"} className={"backdrop"} data-art={"starfield"}>
          </div>
          {"\n  "}
          <div id={"poster"} className={"backdrop"} data-art={"01-awakening"}>
          </div>
          {"\n  "}
          <div id={"world"} className={"backdrop"} data-art={"09-city"}>
          </div>
          {"\n  "}
          <div id={"chamber"} className={"backdrop"} data-art={"07-temple"}>
          </div>
          {"\n  "}
          <div id={"final-orbit"} className={"backdrop"} data-art={"12-horizon"}>
          </div>
          {"\n  "}
          <div id={"sun-light"}>
          </div>
          {"\n  "}
          <canvas id={"universe"}>
          </canvas>
          <svg id={"engine-wake"} xmlns={"http://www.w3.org/2000/svg"} aria-hidden={"true"}>
          </svg>
          {"\n  "}
          <img id={"gateway"} data-src={"city-gateway"} alt={""} />
          {"\n  "}
          <img id={"ruins"} className={"foreground"} data-src={"foreground-ruins"} alt={""} />
          {"\n  "}
          <div id={"atmosphere"}>
          </div>
          <div id={"cloud-veil"} data-art={"cloud-layer"}>
          </div>
          {"\n  "}
          <div id={"living-scene"} className={"added-scene"}>
            {"\n    "}
            <div id={"living-back"} className={"scene-layer scenic-fallback"} data-art={"11-forest"}>
            </div>
            {"\n    "}
            <canvas id={"archive-depth"} className={"parallax-depth"} aria-hidden={"true"}>
            </canvas>
            {"\n    "}
            <div className={"living-shade"}>
            </div>
            {"\n  "}
          </div>
          {"\n  "}
          <div id={"beyond-scene"} className={"added-scene"}>
            {"\n    "}
            <div id={"beyond-back"} className={"scene-layer scenic-fallback"} data-art={"05-floating"}>
            </div>
            {"\n    "}
            <canvas id={"veil-depth"} className={"parallax-depth"} aria-hidden={"true"}>
            </canvas>
            {"\n    "}
            <div className={"beyond-wash"}>
            </div>
            {"\n  "}
          </div>
          {"\n  "}
          <div id={"exposure"}>
          </div>
          <div className={"vignette"}>
          </div>
          <div className={"grain"}>
          </div>
          {"\n"}
        </div>
  );
}

function Topbar() {
  return (
        <header className={"topbar ui"}>
          {"\n  "}
          <a className={"identity"} href={"#awakening"} aria-label={"Eclipse — back to the awakening"}>
            <svg viewBox={"0 0 42 42"} aria-hidden={"true"}>
              <circle cx={"21"} cy={"21"} r={"15"}>
              </circle>
              <path d={"M7 34 35 6M15 3l-3 9M30 30l-3 9"}>
              </path>
              <circle cx={"21"} cy={"21"} r={"7"}>
              </circle>
            </svg>
            <span>
              {"ECLIPSE"}
              <small>
                {"THE LAST FRONTIER"}
              </small>
            </span>
          </a>
          {"\n  "}
          <nav className={"toplinks"} aria-label={"Primary"}>
            <button className={"text-link"} data-jump={"0"}>
              {"The journey"}
            </button>
            <button className={"text-link"} id={"archive-open"}>
              {"Field archive "}
              <span>
                {"↗"}
              </span>
            </button>
          </nav>
          {"\n  "}
          <div className={"header-actions"}>
            <span className={"live-tag"}>
              <i>
              </i>
              {" AN ORIGINAL UNIVERSE"}
            </span>
            <button id={"menu-open"} className={"icon-button"} aria-label={"Open navigation"} aria-expanded={"false"}>
              <span>
              </span>
              <span>
              </span>
            </button>
          </div>
          {"\n"}
        </header>
  );
}

function Journey() {
  return (
        <main id={"journey"} aria-label={"Eclipse cinematic journey"}>
          {"\n  "}
          <div className={"copy-stage ui"}>
            {"\n    "}
            <article className={"chapter active"} id={"awakening"} data-chapter={"0"} aria-labelledby={"hero-heading"}>
              {"\n      "}
              <div className={"eyebrow"}>
                <span className={"hairline"}>
                </span>
                {" 01 / THE AWAKENING"}
              </div>
              {"\n      "}
              <h1 id={"hero-heading"}>
                <span className={"line depth"}>
                  {"THE GALAXY"}
                </span>
                <span className={"line disperse"}>
                  {"IS NOT"}
                </span>
                <span className={"line sweep"}>
                  {"FORGOTTEN."}
                </span>
              </h1>
              {"\n      "}
              <p className={"intro"}>
                {"An ancient power is awakening."}
                <br />
                {"Your journey begins beyond the known stars."}
              </p>
              {"\n      "}
              <button className={"journey-button magnetic"} data-jump={"1"}>
                <span>
                  {"BEGIN THE DESCENT"}
                </span>
                <span className={"button-arrow"}>
                  {"↘"}
                </span>
              </button>
              {"\n      "}
              <div className={"micro hero-note"}>
                {"BEYOND THE STARS, A FORGOTTEN EMPIRE AWAKENS."}
              </div>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter"} id={"descent"} data-chapter={"1"} aria-labelledby={"descent-heading"} inert={""}>
              {"\n      "}
              <div className={"eyebrow"}>
                <span className={"hairline"}>
                </span>
                {" 02 / DESCENT"}
              </div>
              {"\n      "}
              <h2 id={"descent-heading"}>
                <span className={"line"}>
                  {"FOLLOW"}
                </span>
                <span className={"line outline"}>
                  {"THE LAST"}
                </span>
                <span className={"line"}>
                  {"LIGHT."}
                </span>
              </h2>
              {"\n      "}
              <p>
                {"Orbit locked. Aethra is turning beneath you."}
                <br />
                {"Beyond the clouds, a city is still awake."}
              </p>
              {"\n      "}
              <button className={"text-link with-arrow"} data-record={"1"}>
                {"INTERCEPT THE SIGNAL "}
                <span>
                  {"↗"}
                </span>
              </button>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter"} id={"forgotten"} data-chapter={"2"} aria-labelledby={"world-heading"} inert={""}>
              {"\n      "}
              <div className={"eyebrow"}>
                <span className={"hairline"}>
                </span>
                {" 03 / NACRE PRIME"}
              </div>
              {"\n      "}
              <h2 id={"world-heading"}>
                <span className={"line"}>
                  {"THE LAST"}
                </span>
                <span className={"line"}>
                  {"CITY OF"}
                </span>
                <span className={"line warm"}>
                  {"STARLIGHT."}
                </span>
              </h2>
              {"\n      "}
              <p>
                {"Eight million lights. One final refuge."}
                <br />
                {"Follow the signal through the citadel doors."}
              </p>
              {"\n      "}
              <button className={"text-link with-arrow"} data-jump={"3"}>
                {"ENTER THE SANCTUM "}
                <span>
                  {"↗"}
                </span>
              </button>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter"} id={"ancient"} data-chapter={"3"} aria-labelledby={"crystal-heading"} inert={""}>
              {"\n      "}
              <div className={"eyebrow"}>
                <span className={"hairline"}>
                </span>
                {" 04 / INSIDE THE QUIET SANCTUM"}
              </div>
              {"\n      "}
              <h2 id={"crystal-heading"}>
                <span className={"line"}>
                  {"IT WAS"}
                </span>
                <span className={"line outline"}>
                  {"NEVER"}
                </span>
                <span className={"line"}>
                  {"DORMANT."}
                </span>
              </h2>
              {"\n      "}
              <p>
                {"One fragment. The memory of a thousand suns."}
                <br />
                {"The Lumen remembers everything. Even you."}
              </p>
              {"\n      "}
              <button id={"activate"} className={"journey-button magnetic"}>
                <span>
                  {"AWAKEN THE LUMEN"}
                </span>
                <span className={"button-arrow"}>
                  {"✧"}
                </span>
              </button>
              {"\n      "}
              <span id={"activation-status"} className={"micro"} role={"status"}>
                {"CORE STATUS / QUIESCENT"}
              </span>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter living-chapter"} id={"living"} data-chapter={"4"} aria-labelledby={"living-heading"} inert={""}>
              {"\n      "}
              <div className={"living-caption"}>
                <span className={"eyebrow"}>
                  <span className={"hairline"}>
                  </span>
                  {" 05 / THE LIVING ARCHIVE"}
                </span>
                <span className={"micro"}>
                  {"NOCTURNE · NORTHERN AETHRA"}
                </span>
              </div>
              {"\n      "}
              <div className={"living-main"}>
                {"\n        "}
                <h2 id={"living-heading"} data-split={"words"}>
                  <span className={"line"}>
                    {"THE DARK"}
                  </span>
                  <span className={"line"}>
                    {"IS "}
                    <em data-emphasis={""}>
                      {"ALIVE."}
                    </em>
                  </span>
                </h2>
                {"\n        "}
                <p>
                  {"Every leaf holds a memory."}
                  <br />
                  {"Every root carries the same impossible signal."}
                </p>
                {"\n        "}
                <button className={"text-link with-arrow"} data-record={"10"}>
                  {"READ THE LIVING ARCHIVE "}
                  <span>
                    {"↗"}
                  </span>
                </button>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"signal-observation"}>
                {"\n        "}
                <span className={"signal-kicker"}>
                  <i>
                  </i>
                  {" FIRST CONTACT / BIOLOGICAL"}
                </span>
                {"\n        "}
                <div className={"signal-reading"}>
                  <strong>
                    {"11.04"}
                  </strong>
                  <span>
                    {"Hz"}
                    <br />
                    {"RESONANCE"}
                  </span>
                </div>
                {"\n        "}
                <svg className={"signal-wave"} viewBox={"0 0 300 44"} aria-hidden={"true"}>
                  <path className={"wave-base"} d={"M0 22H300"}>
                  </path>
                  <path className={"wave-live"} d={"M0 22H38l6-4 5 8 6-17 6 31 6-24 6 12 7-6h28l7-11 6 23 7-32 7 40 7-29 7 15 7-6h28l7-7 7 18 7-29 7 31 7-17 7 6 7-2h45"}>
                  </path>
                </svg>
                {"\n        "}
                <p>
                  {"A forest older than the empire."}
                  <br />
                  {"A heartbeat that answers your own."}
                </p>
                {"\n        "}
                <div className={"signal-status"}>
                  <span>
                    {"ORIGIN / UNKNOWN"}
                  </span>
                  <span>
                    {"CONNECTION / "}
                    <b>
                      {"ALIVE"}
                    </b>
                  </span>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"living-bottom"}>
                <span>
                  {"NOT EVERYTHING LOST"}
                  <br />
                  {"WANTS TO BE FOUND."}
                </span>
                <button data-jump={"5"} className={"text-link"}>
                  {"FOLLOW THE SIGNAL "}
                  <span>
                    {"↗"}
                  </span>
                </button>
              </div>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter finale"} id={"frontier"} data-chapter={"5"} aria-labelledby={"final-heading"} inert={""}>
              {"\n      "}
              <div className={"eyebrow"}>
                <span className={"hairline"}>
                </span>
                {" 06 / THE FINAL FRONTIER"}
              </div>
              {"\n      "}
              <h2 id={"final-heading"}>
                <span className={"line"}>
                  {"EVERY LEGEND"}
                </span>
                <span className={"line outline"}>
                  {"BEGINS"}
                </span>
                <span className={"line"}>
                  {"BEYOND THE STARS."}
                </span>
              </h2>
              {"\n      "}
              <p>
                {"The star is dying. The frontier is calling."}
                <br />
                {"What will you leave in its light?"}
              </p>
              {"\n      "}
              <button className={"journey-button magnetic"} data-jump={"6"}>
                <span>
                  {"BEYOND THE VEIL"}
                </span>
                <span className={"button-arrow"}>
                  {"↗"}
                </span>
              </button>
              {"\n    "}
            </article>
            {"\n    "}
            <article className={"chapter beyond-chapter"} id={"beyond"} data-chapter={"6"} aria-labelledby={"beyond-heading"} inert={""}>
              {"\n      "}
              <div className={"beyond-caption"}>
                <span className={"eyebrow"}>
                  <span className={"hairline"}>
                  </span>
                  {" 07 / BEYOND THE VEIL"}
                </span>
                <span>
                  {"THE SUSPENDED SEA"}
                  <br />
                  <b>
                    {"18° 04′ N / 71° 09′ E"}
                  </b>
                </span>
              </div>
              {"\n      "}
              <div className={"beyond-bottom"}>
                {"\n        "}
                <h2 id={"beyond-heading"} data-split={"words"}>
                  <span className={"line"}>
                    {"SOME LIGHT"}
                  </span>
                  <span className={"line"}>
                    <em data-emphasis={""}>
                      {"NEVER DIES."}
                    </em>
                  </span>
                </h2>
                {"\n        "}
                <div className={"beyond-invitation"}>
                  <p>
                    {"Past the last star, a world is waiting."}
                    <br />
                    {"Give its story a beginning."}
                  </p>
                  <button id={"enter-universe"} className={"journey-button solid magnetic"}>
                    <span>
                      {"ENTER THE UNIVERSE"}
                    </span>
                    <span className={"button-arrow"}>
                      {"→"}
                    </span>
                  </button>
                  <span className={"micro"}>
                    {"YOUR FRONTIER. YOUR FIRST CHAPTER."}
                  </span>
                </div>
                {"\n      "}
              </div>
              {"\n    "}
            </article>
            {"\n  "}
          </div>
          {"\n  "}
          <aside id={"last-transmission"} className={"ui"} aria-label={"The Vesper’s final transmission"} aria-hidden={"true"}>
            {"\n    "}
            <span className={"eyebrow"}>
              {"VESPER / FINAL TRANSMISSION"}
            </span>
            {"\n    "}
            <div className={"transmission-line"}>
              <span>
              </span>
            </div>
            {"\n    "}
            <p id={"transmission-copy"}>
              {"We followed a dying star."}
              <br />
              {"It led us to a living world."}
            </p>
            {"\n    "}
            <span className={"transmission-note"}>
              {"THE SIGNAL WAS NEVER A WARNING."}
            </span>
            {"\n    "}
            <span className={"micro"}>
              {"SCROLL TO CROSS THE VEIL "}
              <span aria-hidden={"true"}>
                {"↓"}
              </span>
            </span>
            {"\n  "}
          </aside>
          {"\n  "}
          <div className={"scene-interface ui"}>
            {"\n    "}
            <div id={"orbit-controls"} hidden={""}>
              {"\n      "}
              <div id={"orbit-drag"} role={"slider"} tabIndex={"0"} aria-label={"Orbit Aethra. Drag horizontally or use the arrow keys."} aria-valuemin={"-12"} aria-valuemax={"12"} aria-valuenow={"0"} aria-valuetext={"Centered orbit"}>
              </div>
              {"\n      "}
              <button id={"shuttle-hit"} aria-label={"Boost the shuttle engines"} title={"Boost the shuttle engines"}>
                <span>
                  {"BOOST ENGINES ↗"}
                </span>
              </button>
              {"\n      "}
              <div className={"orbit-toolbar"}>
                <span id={"orbit-hint"}>
                  {"↔ DRAG THE PLANET"}
                </span>
                <button id={"flight-boost"}>
                  {"BOOST ENGINES ↗"}
                </button>
                <button id={"orbit-reset"} aria-label={"Reset the orbital view"}>
                  {"RESET"}
                </button>
              </div>
              {"\n      "}
              <span id={"flight-status"} className={"sr-only"} role={"status"} aria-live={"polite"}>
                {"Shuttle cruising. Click the shuttle to boost its engines."}
              </span>
              {"\n    "}
            </div>
            {"\n    "}
            <div className={"coordinates"}>
              <span id={"sector-label"}>
                {"AETHRA SYSTEM"}
              </span>
              <span id={"coordinate-value"}>
                {"RA 08h 41m · DEC −21°"}
              </span>
              <i>
              </i>
            </div>
            {"\n    "}
            <button id={"location-hotspot"} className={"hotspot"} data-jump={"2"} aria-label={"Descend to Nacre Prime"}>
              <span className={"hotspot-dot"}>
                {"↘"}
              </span>
              <span className={"hotspot-label"}>
                {"NACRE PRIME"}
                <small>
                  {"SELECT TO DESCEND"}
                </small>
              </span>
            </button>
            {"\n    "}
            <button id={"temple-hotspot"} className={"hotspot"} data-jump={"3"} aria-label={"Fly into the Quiet Sanctum"} hidden={""}>
              <span className={"hotspot-dot"}>
                {"↗"}
              </span>
              <span className={"hotspot-label"}>
                {"THE QUIET SANCTUM"}
                <small>
                  {"ENTER THE INNER ROOM"}
                </small>
              </span>
            </button>
            {"\n    "}
            <button id={"ship-hotspot"} className={"hotspot"} data-record={"5"} aria-label={"Inspect the Vesper flagship"} hidden={""}>
              <span className={"hotspot-dot"}>
                {"+"}
              </span>
              <span className={"hotspot-label"}>
                {"VESPER"}
                <small>
                  {"FRONTIER CLASS / FLAGSHIP"}
                </small>
              </span>
            </button>
            {"\n    "}
            <div id={"crystal-controls"} hidden={""}>
              <div id={"crystal-drag"} tabIndex={"0"} role={"slider"} aria-label={"Rotate the Lumen crystal. Use left and right arrow keys."} aria-valuemin={"-28"} aria-valuemax={"28"} aria-valuenow={"0"}>
                <span className={"drag-corners"}>
                </span>
              </div>
              <div className={"drag-label"}>
                <span>
                  {"↔"}
                </span>
                {" DRAG TO EXPLORE "}
                <button id={"crystal-reset"}>
                  {"RESET"}
                </button>
              </div>
            </div>
            {"\n  "}
          </div>
          {"\n  "}
          <div className={"scroll-space"} aria-hidden={"true"}>
          </div>
          {"\n"}
        </main>
  );
}

function BottomHud() {
  return (
        <footer className={"bottom-hud ui"}>
          {"\n  "}
          <div className={"travel-hint"}>
            <span className={"scroll-mouse"}>
            </span>
            <span id={"scroll-label"}>
              {"SCROLL TO EXPLORE"}
            </span>
          </div>
          {"\n  "}
          <nav id={"chapter-nav"} aria-label={"Journey chapters"}>
            <div className={"route-track"}>
              <div id={"route-progress"}>
              </div>
            </div>
            <button data-jump={"0"} aria-current={"step"}>
              <b>
                {"01"}
              </b>
              <span>
                {"Awakening"}
              </span>
            </button>
            <button data-jump={"1"}>
              <b>
                {"02"}
              </b>
              <span>
                {"Descent"}
              </span>
            </button>
            <button data-jump={"2"}>
              <b>
                {"03"}
              </b>
              <span>
                {"Nacre Prime"}
              </span>
            </button>
            <button data-jump={"3"}>
              <b>
                {"04"}
              </b>
              <span>
                {"The sanctum"}
              </span>
            </button>
            <button data-jump={"4"}>
              <b>
                {"05"}
              </b>
              <span>
                {"Living archive"}
              </span>
            </button>
            <button data-jump={"5"}>
              <b>
                {"06"}
              </b>
              <span>
                {"Final frontier"}
              </span>
            </button>
            <button data-jump={"6"}>
              <b>
                {"07"}
              </b>
              <span>
                {"Beyond the veil"}
              </span>
            </button>
          </nav>
          {"\n  "}
          <div className={"utilities"}>
            <button id={"sound"} aria-pressed={"false"} aria-label={"Enable ambient sound"}>
              <span className={"sound-bars"}>
                <i>
                </i>
                <i>
                </i>
                <i>
                </i>
                <i>
                </i>
              </span>
              <span>
                {"SOUND OFF"}
              </span>
            </button>
            <button id={"motion"} aria-pressed={"false"} aria-label={"Pause ambient motion"}>
              {"Ⅱ"}
            </button>
            <button id={"motion-mode"} aria-pressed={"false"} aria-label={"Use reduced motion"}>
              {"REDUCE MOTION"}
            </button>
            <button id={"quality"} aria-label={"Switch rendering quality"} title={"Rendering quality"}>
              {"AUTO"}
            </button>
          </div>
          {"\n"}
        </footer>
  );
}

function Loading() {
  return (
        <div id={"loading"} role={"status"}>
          <span className={"loading-orbit"}>
          </span>
          <span>
            {"ESTABLISHING UPLINK"}
          </span>
          <button id={"skip-intro"}>
            {"SKIP INTRO →"}
          </button>
        </div>
  );
}

function Cursor() {
  return (
        <div id={"cursor"} aria-hidden={"true"}>
          <span>
            {"EXPLORE"}
          </span>
        </div>
  );
}

function Diagnostics() {
  return (
        <aside id={"diagnostics"} hidden={""} aria-label={"Rendering diagnostics"}>
        </aside>
  );
}

function MenuDialog() {
  return (
        <dialog id={"menu-dialog"} className={"menu-dialog"}>
          <button className={"dialog-close"} data-close={""} aria-label={"Close navigation"}>
            {"×"}
          </button>
          <span className={"eyebrow"}>
            {"ECLIPSE / JOURNEY INDEX"}
          </span>
          <div className={"menu-chapters"}>
            <button data-jump={"0"}>
              <small>
                {"01"}
              </small>
              {"The awakening"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"1"}>
              <small>
                {"02"}
              </small>
              {"Descent"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"2"}>
              <small>
                {"03"}
              </small>
              {"Nacre Prime"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"3"}>
              <small>
                {"04"}
              </small>
              {"The quiet sanctum"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"4"}>
              <small>
                {"05"}
              </small>
              {"The living archive"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"5"}>
              <small>
                {"06"}
              </small>
              {"The final frontier"}
              <span>
                {"↗"}
              </span>
            </button>
            <button data-jump={"6"}>
              <small>
                {"07"}
              </small>
              {"Beyond the veil"}
              <span>
                {"↗"}
              </span>
            </button>
          </div>
          <div className={"menu-bottom"}>
            <span>
              {"Beyond the stars, a forgotten empire awakens."}
            </span>
            <button className={"text-link"} id={"menu-archive"}>
              {"OPEN FIELD ARCHIVE ↗"}
            </button>
            <small>
              {"AN ORIGINAL SCI-FI UNIVERSE · © 2026 ECLIPSE"}
            </small>
          </div>
        </dialog>
  );
}

function ArchiveDialog() {
  return (
        <dialog id={"archive-dialog"} className={"archive-dialog"}>
          <button className={"dialog-close"} data-close={""} aria-label={"Close field archive"}>
            {"×"}
          </button>
          <div className={"archive-heading"}>
            <span className={"eyebrow"}>
              {"TRANSMISSIONS FROM THE FRONTIER"}
            </span>
            <h2>
              {"THE FIELD ARCHIVE"}
              <span>
                {"12"}
              </span>
            </h2>
            <p>
              {"Fragments of a universe waiting to be discovered."}
            </p>
          </div>
          <div className={"archive-grid"} id={"archive-grid"}>
          </div>
          <footer>
            {"ORIGINAL WORLDS. UNWRITTEN HISTORIES. "}
            <span>
              {"ECLIPSE / 001—012"}
            </span>
          </footer>
        </dialog>
  );
}

function RecordDialog() {
  return (
        <dialog id={"record-dialog"} className={"record-dialog"}>
          <button className={"dialog-close"} data-close={""} aria-label={"Close transmission"}>
            {"×"}
          </button>
          <div className={"record-art"}>
            <img id={"record-image"} alt={""} />
            <div className={"record-scanline"}>
            </div>
            <span id={"record-number"}>
            </span>
          </div>
          <div className={"record-content"}>
            <span id={"record-type"} className={"eyebrow"}>
            </span>
            <h2 id={"record-title"}>
            </h2>
            <p id={"record-description"}>
            </p>
            <dl id={"record-stats"}>
            </dl>
            <div className={"record-actions"}>
              <button id={"record-prev"} aria-label={"Previous transmission"}>
                {"←"}
              </button>
              <span id={"record-count"}>
              </span>
              <button id={"record-next"} aria-label={"Next transmission"}>
                {"→"}
              </button>
            </div>
          </div>
        </dialog>
  );
}

function UniverseDialog() {
  return (
        <dialog id={"universe-dialog"} className={"universe-dialog"}>
          <button className={"dialog-close"} data-close={""} aria-label={"Close universe briefing"}>
            {"×"}
          </button>
          <img data-src={"04-warrior"} className={"warrior"} alt={"An original ivory-armored frontier sentinel"} />
          <div className={"universe-copy"}>
            <span className={"eyebrow"}>
              {"YOUR JOURNEY IS ONLY BEGINNING"}
            </span>
            <h2>
              {"CHOOSE WHAT"}
              <br />
              {"SURVIVES."}
            </h2>
            <p>
              {"Three factions. One dying star."}
              <br />
              {"No future without a choice."}
            </p>
            <div role={"group"} aria-label={"Choose a faction"} className={"factions"}>
              <button data-faction={"0"} aria-pressed={"true"}>
                <span>
                  {"◈"}
                </span>
                {" THE WAYFARERS"}
              </button>
              <button data-faction={"1"} aria-pressed={"false"}>
                <span>
                  {"⌁"}
                </span>
                {" THE VESPER ACCORD"}
              </button>
              <button data-faction={"2"} aria-pressed={"false"}>
                <span>
                  {"⟁"}
                </span>
                {" THE KEEPERS"}
              </button>
            </div>
            <p id={"faction-lore"}>
              {"Explorers without a flag. You believe the frontier belongs to everyone willing to cross it."}
            </p>
            <button className={"journey-button solid"} id={"faction-enter"}>
              <span>
                {"ENTER AS A WAYFARER"}
              </span>
              <span>
                {"→"}
              </span>
            </button>
            <span id={"faction-status"} className={"micro"} role={"status"}>
              {"EXPLORE THE UNIVERSE · NO ACCOUNT REQUIRED"}
            </span>
          </div>
        </dialog>
  );
}

function Noscript() {
  return (
        <noscript>
          <style>
            {"#loading{display:none}.chapter:first-child{opacity:1!important}.backdrop#poster{opacity:1}"}
          </style>
          <div className={"no-script"}>
            {"Enable JavaScript for the interactive journey. Scene imagery is hosted in Aura Assets."}
          </div>
        </noscript>
  );
}

export default function EclipsePage() {
  return (
    <>
      <SkipLink />
      <Cinema />
      <Topbar />
      <Journey />
      <BottomHud />
      <Loading />
      <Cursor />
      <Diagnostics />
      <MenuDialog />
      <ArchiveDialog />
      <RecordDialog />
      <UniverseDialog />
      <Noscript />
    </>
  );
}