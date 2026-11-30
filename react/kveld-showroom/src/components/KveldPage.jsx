function Div() {
  return (
        <div className={"loader"} aria-hidden={"true"}>
          {"\n"}
          <div className={"loader__ring"}>
            {"\n"}
            <svg viewBox={"0 0 400 400"}>
              {"\n"}
              <defs>
                <linearGradient id={"loader-fade"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"200"} x2={"0"} y2={"280"}>
                  <stop className={"loader__stop"} offset={"0"} />
                  <stop className={"loader__stop"} offset={"0.55"} stopOpacity={"0.55"} />
                  <stop className={"loader__stop"} offset={"1"} stopOpacity={"0"} />
                </linearGradient>
              </defs>
              {"\n"}
              <path className={"loader__track"} d={"M59.8 277.1A160 160 0 1 1 340.2 277.1"} />
              {"\n"}
              <path className={"loader__arc"} d={"M59.8 277.1A160 160 0 1 1 340.2 277.1"} />
              {"\n"}
              <circle className={"loader__tip"} r={"4"} />
              {"\n"}
            </svg>
            {"\n"}
            <div className={"loader__in"}>
              <p className={"loader__mark"}>
                {"KVELD"}
              </p>
              <p className={"loader__count"}>
                <span data-count={""}>
                  {"000"}
                </span>
              </p>
            </div>
            {"\n"}
          </div>
          {"\n"}
        </div>
  );
}

function Main() {
  return (
        <main>
          {"\n"}
          <section className={"room"} id={"room"} aria-label={"The showroom"}>
            {"\n"}
            <canvas className={"room__gl"} aria-hidden={"true"}>
            </canvas>
            {"\n"}
            <p className={"room__fallback"}>
              {"The showroom needs WebGL. The drawings below still work."}
            </p>
            {"\n"}
            <div className={"room__ui"}>
              {"\n"}
              <div className={"room__copy"}>
                {"\n"}
                <p className={"eyebrow"} data-intro={""}>
                  {"Showroom · Seven guitars"}
                </p>
                {"\n"}
                <h1 className={"room__h1"} data-split={""}>
                  {"Drawn from"}
                  <br />
                  {"the "}
                  <em>
                    {"originals"}
                  </em>
                  {"."}
                </h1>
                {"\n"}
                <p className={"room__lede"} data-intro={""}>
                  {"Seven guitars rebuilt from the measured drawings of instruments that shaped the sound. One quiet room to hear them in."}
                </p>
                {"\n"}
              </div>
              {"\n"}
              <div className={"room__stage"}>
                {"\n"}
                <div className={"room__title"} aria-live={"polite"}>
                  {"\n"}
                  <p className={"room__count"}>
                    <span data-no={""}>
                      {"01"}
                    </span>
                    <i>
                      {"/"}
                    </i>
                    {"07"}
                  </p>
                  {"\n"}
                  <h2 className={"room__name"}>
                    <span data-name={""}>
                      {"Floe"}
                    </span>
                  </h2>
                  {"\n"}
                </div>
                {"\n"}
                <button className={"room__view"} type={"button"} data-view={""}>
                  {"\n"}
                  <span>
                    {"View guitar"}
                  </span>
                  {"\n"}
                  <svg viewBox={"0 0 24 10"} aria-hidden={"true"}>
                    <path d={"M0 5h22M18 1l4 4-4 4"} fill={"none"} stroke={"currentColor"} />
                  </svg>
                  {"\n"}
                </button>
                {"\n"}
              </div>
              {"\n"}
              <nav className={"room__controls"} aria-label={"Choose a guitar"}>
                {"\n"}
                <button className={"room__arrow room__arrow--halo"} type={"button"} data-prev={""} aria-label={"Previous guitar"}>
                  {"\n"}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M14 6l-6 6 6 6"} fill={"none"} stroke={"currentColor"} />
                  </svg>
                  {"\n"}
                </button>
                {"\n"}
                <button className={"room__arrow room__arrow--halo"} type={"button"} data-next={""} aria-label={"Next guitar"}>
                  {"\n"}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M10 6l6 6-6 6"} fill={"none"} stroke={"currentColor"} />
                  </svg>
                  {"\n"}
                </button>
                {"\n"}
              </nav>
              {"\n"}
              <a className={"room__scroll"} href={"#drawings"} data-scroll-cue={""}>
                <span>
                  {"Scroll"}
                </span>
                <i>
                </i>
              </a>
              {"\n"}
            </div>
            {"\n"}
            <div className={"walk"} data-walk={""} aria-hidden={"true"}>
              {"\n"}
              <div className={"walk__shade"}>
              </div>
              {"\n"}
            </div>
            {"\n"}
            <aside className={"closeup"} aria-hidden={"true"} data-closeup={""}>
              {"\n"}
              <div className={"closeup__shade"} data-cu-shade={""}>
              </div>
              {"\n"}
              <button className={"closeup__back"} type={"button"} data-back={""}>
                {"\n"}
                <svg viewBox={"0 0 24 10"} aria-hidden={"true"}>
                  <path d={"M24 5H2M6 1L2 5l4 4"} fill={"none"} stroke={"currentColor"} />
                </svg>
                {"\n"}
                <span>
                  {"Back to the room"}
                </span>
                {"\n"}
              </button>
              {"\n"}
              <div className={"closeup__panel"}>
                {"\n"}
                <p className={"closeup__no"}>
                  <span data-cu-no={""}>
                    {"01"}
                  </span>
                  <i>
                    {"/"}
                  </i>
                  {"07"}
                  <b data-cu-after={""}>
                    {"After a 1950s single-cut"}
                  </b>
                </p>
                {"\n"}
                <h3 className={"closeup__name"}>
                  <span data-cu-name={""}>
                    {"Floe"}
                  </span>
                </h3>
                {"\n"}
                <p className={"closeup__claim"} data-cu-claim={""}>
                </p>
                {"\n"}
                <div className={"closeup__offer"}>
                  {"\n"}
                  <ul className={"closeup__figures"} data-cu-figures={""}>
                  </ul>
                  {"\n"}
                  <button className={"closeup__book"} type={"button"} data-cu-book={""}>
                    {"\n"}
                    <span>
                      {"Book a visit"}
                    </span>
                    {"\n"}
                    <svg viewBox={"0 0 24 10"} aria-hidden={"true"}>
                      <path d={"M0 5h22M18 1l4 4-4 4"} fill={"none"} stroke={"currentColor"} />
                    </svg>
                    {"\n"}
                  </button>
                  {"\n"}
                </div>
                {"\n"}
                <dl className={"closeup__specs"} data-specs={""}>
                </dl>
                {"\n"}
                <div className={"closeup__ours"}>
                  {"\n"}
                  <p className={"closeup__k"}>
                    {"Ours, not the sheet's"}
                  </p>
                  {"\n"}
                  <p className={"closeup__v"} data-cu-ours={""}>
                  </p>
                  {"\n"}
                </div>
                {"\n"}
              </div>
              {"\n"}
              <nav className={"closeup__rail"} aria-label={"The seven guitars"}>
                {"\n"}
                <button className={"room__arrow"} type={"button"} data-cu-prev={""} aria-label={"Previous guitar"}>
                  {"\n"}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M14 6l-6 6 6 6"} fill={"none"} stroke={"currentColor"} />
                  </svg>
                  {"\n"}
                </button>
                {"\n"}
                <ol className={"closeup__names"} data-cu-names={""}>
                </ol>
                {"\n"}
                <button className={"room__arrow"} type={"button"} data-cu-next={""} aria-label={"Next guitar"}>
                  {"\n"}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M10 6l6 6-6 6"} fill={"none"} stroke={"currentColor"} />
                  </svg>
                  {"\n"}
                </button>
                {"\n"}
                <p className={"closeup__hint"}>
                  {"Drag to turn it. Scroll to come closer."}
                </p>
                {"\n"}
              </nav>
              {"\n"}
            </aside>
            {"\n"}
          </section>
          {"\n"}
          <section className={"drawing"} id={"drawings"} data-theme={"light"}>
            {"\n"}
            <div className={"drawing__head"}>
              {"\n"}
              <p className={"eyebrow"} data-reveal={""}>
                {"Floe · From the drawing"}
              </p>
              {"\n"}
              <h2 className={"drawing__h2"} data-split={""}>
                {"The numbers"}
                <br />
                {"came "}
                <em>
                  {"first"}
                </em>
                {"."}
              </h2>
              {"\n"}
              <p className={"drawing__text"} data-reveal={""}>
                {"Floe follows a 1950s single-cut drawn at full scale. We kept every number on that sheet, from the 25.5 inch scale to the 7.25 inch fretboard radius, and redrew only what carries our name: the headstock, the markers and the logo. The drawing below is plotted from the same figures that built the model above."}
              </p>
              {"\n"}
            </div>
            {"\n"}
            <figure className={"drawing__plate"} data-plate={""}>
              {"\n"}
              <svg className={"blueprint"} data-blueprint={""} role={"img"} aria-label={"Plan view of the Floe with its main dimensions"}>
              </svg>
              {"\n"}
              <figcaption>
                {"Plan view · 1:1 source, shown reduced · dimensions in inches"}
              </figcaption>
              {"\n"}
            </figure>
            {"\n"}
            <ol className={"specs"} data-spec-list={""}>
            </ol>
            {"\n"}
          </section>
          {"\n"}
          <section className={"shop"} id={"workshop"} aria-label={"The workshop"}>
          </section>
          {"\n"}
          <section className={"spot"} id={"guitars"} aria-label={"The seven guitars"}>
          </section>
          {"\n"}
          <section className={"order"} id={"order"} data-theme={"light"} aria-label={"How to order"}>
          </section>
          {"\n"}
          <footer className={"visit"} id={"visit"}>
            {"\n"}
            <p className={"eyebrow"} data-reveal={""}>
              {"03 · Visit"}
            </p>
            {"\n"}
            <h2 className={"visit__h2"} data-split={""}>
              {"Come and hear"}
              <br />
              {"them "}
              <em>
                {"played"}
              </em>
              {"."}
            </h2>
            {"\n"}
            <a className={"visit__ghost"} href={"#room"} data-reveal={""}>
              {"Book a visit"}
            </a>
            {"\n"}
            <div className={"visit__meta"} data-reveal={""}>
              {"\n"}
              <p>
                {"KVELD Room 01"}
                <br />
                {"59.1244° N, 11.3875° E"}
              </p>
              {"\n"}
              <p>
                {"Open by appointment"}
                <br />
                {"Thursday to Saturday"}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </footer>
          {"\n"}
        </main>
  );
}

export default function KveldPage() {
  return (
    <>
      <Div />
      <Main />
    </>
  );
}
