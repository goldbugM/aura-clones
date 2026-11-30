function A() {
  return (
        <a className={"skip-link"} href={"#s-request"} data-go={"s-request"}>
          {"Skip to the loan request"}
        </a>
  );
}

function Div() {
  return (
        <div className={"stage"} aria-hidden={"true"}>
          {"\n      "}
          <canvas id={"c2v3-canvas"}>
          </canvas>
          {"\n    "}
        </div>
  );
}

function Nav() {
  return (
        <header className={"nav is-away"} id={"nav"}>
          {"\n      "}
          <a className={"nav-mark"} href={"#s-hero"} data-go={"s-hero"}>
            {"Veloce Privé"}
          </a>
          {"\n      "}
          <p className={"nav-where"} id={"nav-where"}>
            <span className={"nw-n"}>
              {"Hall"}
            </span>
            {"Open tonight"}
          </p>
          {"\n      "}
          <nav className={"nav-links"} aria-label={"Sections"}>
            {"\n        "}
            <button type={"button"} className={"ix-open"} id={"ix-open"} aria-expanded={"false"} aria-controls={"ix"}>
              {"Index"}
            </button>
            {"\n        "}
            <a href={"#s-request"} data-go={"s-request"} className={"nav-request"}>
              {"Request a loan"}
            </a>
            {"\n      "}
          </nav>
          {"\n      "}
          <div className={"nav-progress"} aria-hidden={"true"}>
            <i>
            </i>
          </div>
          {"\n    "}
        </header>
  );
}

function Noscript() {
  return (
        <noscript>
          {"\n      "}
          <style>
            {".nav.is-away { transform: none; opacity: 1; pointer-events: auto; }"}
          </style>
          {"\n      "}
          <p className={"no-light"}>
            {"The lights are off tonight: this page needs JavaScript to open the rooms. The collection is still here. Call the registrar on +377 98 06 36 36."}
          </p>
          {"\n    "}
        </noscript>
  );
}

function NoLight() {
  return (
        <p className={"no-light"} id={"no-light"} hidden={""}>
          {"\n      The lights are off in the rooms tonight, so you can’t walk through them on this device. The cars are all still in the collection: their terms are below, and the registrar is on +377 98 06 36 36.\n    "}
        </p>
  );
}

function Main() {
  return (
        <main>
          {"\n      "}
          <section className={"sec sec-hero"} id={"s-hero"} data-sec={"hero"}>
            {"\n        "}
            <div className={"pin"}>
              {"\n          "}
              <h1 className={"sr-only"}>
                {"Veloce Privé, a private collection of six cars, lent by the day and delivered to your door"}
              </h1>
              {"\n        "}
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-1"} data-sec={"room"} data-room={"0"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-br"} data-window={"0.2057,0.5029"} data-car={"ferrari"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-2"} data-sec={"room"} data-room={"1"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-tl"} data-window={"0.4,0.97"} data-car={"porsche"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-terms"} id={"s-terms"} data-sec={"terms"}>
            {"\n        "}
            <div className={"pin"}>
              {"\n          "}
              <div className={"terms reveal"} data-window={"0.2025,0.645"}>
                {"\n            "}
                <h2 className={"terms-title"}>
                  {"Insured nail"}
                  <br />
                  {"to nail"}
                  <span className={"period"}>
                    {"."}
                  </span>
                </h2>
                {"\n            "}
                <p className={"terms-intro"}>
                  {"Museums use the phrase for a loan that’s covered from the moment a work leaves its wall until it’s back on it. Ours work the same way."}
                </p>
                {"\n            "}
                <div className={"terms-grid"}>
                  {"\n              "}
                  <div className={"term"} data-page={"0"}>
                    {"\n                "}
                    <h3>
                      {"What the fee covers"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"Delivery and collection, fully comprehensive insurance, a full tank, and 200 kilometres a day (150 for the Senna and the Chiron). Extra kilometres are charged at the rate on each car’s label."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"term"} data-page={"0"}>
                    {"\n                "}
                    <h3>
                      {"The deposit"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"Held on a credit card in your name and released within seven days of collection. It’s also your excess, so it’s the most you could ever owe us."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"term"} data-page={"1"}>
                    {"\n                "}
                    <h3>
                      {"Who can borrow"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"Anyone over 25 with a full licence held for three years. For the Senna and the Chiron, 30 and five years. Bring your passport, and an international permit outside the EU."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"term"} data-page={"1"}>
                    {"\n                "}
                    <h3>
                      {"The courier"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"The person who looks after the car brings it to your home, hotel, marina or private terminal, between 7:00 and 23:00. Two days to move a car within Europe, ten to Dubai or Miami."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"term"} data-page={"2"}>
                    {"\n                "}
                    <h3>
                      {"The condition report"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"You walk round the car together and both sign one page. It’s read again when the car is collected. Allow half an hour, longer if you’d like a first drive with them beside you."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"term"} data-page={"2"}>
                    {"\n                "}
                    <h3>
                      {"Changing your mind"}
                    </h3>
                    {"\n                "}
                    <p>
                      {"Free until 72 hours before delivery. After that, half the fee. If we ever have to cancel, you pay nothing and we offer you the next car in the collection."}
                    </p>
                    {"\n              "}
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-3"} data-sec={"room"} data-room={"2"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-tr"} data-window={"0.216,0.528"} data-car={"lamborghini"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-4"} data-sec={"room"} data-room={"3"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-tl"} data-window={"0.2057,0.5029"} data-car={"gallardo"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-5"} data-sec={"room"} data-room={"4"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-bl"} data-window={"0.1906,0.4659"} data-car={"mclaren"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-room"} id={"s-room-6"} data-sec={"room"} data-room={"5"}>
            {"\n        "}
            <div className={"pin"}>
              <article className={"label reveal label-ml"} data-window={"0.36,0.97"} data-car={"bugatti"}>
              </article>
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-works"} id={"s-works"} data-sec={"works"}>
            {"\n        "}
            <div className={"pin"}>
              {"\n          "}
              <div className={"works reveal"} data-window={"0.3,1.01"}>
                {"\n            "}
                <h2 className={"works-title"}>
                  {"List of works"}
                </h2>
                {"\n            "}
                <p className={"works-intro"}>
                  {"All fees in euros, taxes included. Every car can be delivered in all five cities."}
                </p>
                {"\n            "}
                <div className={"works-table"}>
                  {"\n              "}
                  <div className={"works-row works-head"} aria-hidden={"true"}>
                    {"\n                "}
                    <span>
                      {"No."}
                    </span>
                    {"\n                "}
                    <span>
                      {"Work"}
                    </span>
                    {"\n                "}
                    <span className={"r h-day"}>
                      {"Day"}
                    </span>
                    {"\n                "}
                    <span className={"r"}>
                      {"Three days"}
                    </span>
                    {"\n                "}
                    <span className={"r"}>
                      {"Week"}
                    </span>
                    {"\n                "}
                    <span className={"r"}>
                      {"Month"}
                    </span>
                    {"\n                "}
                    <span className={"r"}>
                      {"Deposit"}
                    </span>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div id={"works-rows"}>
                  </div>
                  {"\n            "}
                </div>
                {"\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </section>
          {"\n\n      "}
          <section className={"sec sec-request"} id={"s-request"} data-sec={"request"}>
            {"\n        "}
            <div className={"pin"}>
              {"\n          "}
              <div className={"request reveal"} data-window={"0.3,1.01"}>
                {"\n            "}
                <h2 className={"request-title"}>
                  {"Request a loan"}
                  <span className={"period"}>
                    {"."}
                  </span>
                </h2>
                {"\n            "}
                <form className={"loan-form"} id={"loan-form"} novalidate={""}>
                  {"\n              "}
                  <div className={"field"}>
                    {"\n                "}
                    <label htmlFor={"f-car"}>
                      {"Car"}
                    </label>
                    {"\n                "}
                    <select id={"f-car"} name={"car"}>
                    </select>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"field"}>
                    {"\n                "}
                    <label htmlFor={"f-city"}>
                      {"City"}
                    </label>
                    {"\n                "}
                    <select id={"f-city"} name={"city"}>
                    </select>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"field field-dates"}>
                    {"\n                "}
                    <span className={"field-label"} id={"dates-label"}>
                      {"Dates"}
                    </span>
                    {"\n                "}
                    <div className={"dates"} role={"group"} aria-labelledby={"dates-label"}>
                      {"\n                  "}
                      <span className={"date-field"}>
                        <input type={"date"} id={"f-from"} name={"from"} aria-label={"From"} required={""} />
                        <span className={"date-shown"} id={"f-from-shown"} aria-hidden={"true"}>
                        </span>
                      </span>
                      {"\n                  "}
                      <span className={"dates-to"} aria-hidden={"true"}>
                        {"to"}
                      </span>
                      {"\n                  "}
                      <span className={"date-field"}>
                        <input type={"date"} id={"f-to"} name={"to"} aria-label={"To"} required={""} />
                        <span className={"date-shown"} id={"f-to-shown"} aria-hidden={"true"}>
                        </span>
                      </span>
                      {"\n                "}
                    </div>
                    {"\n                "}
                    <p className={"field-error"} id={"err-dates"} aria-live={"polite"}>
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"field"}>
                    {"\n                "}
                    <label htmlFor={"f-name"}>
                      {"Name"}
                    </label>
                    {"\n                "}
                    <input type={"text"} id={"f-name"} name={"name"} autocomplete={"name"} placeholder={"As on your licence"} required={""} />
                    {"\n                "}
                    <p className={"field-error"} id={"err-name"} aria-live={"polite"}>
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <div className={"field"}>
                    {"\n                "}
                    <label htmlFor={"f-contact"}>
                      {"Phone or email"}
                    </label>
                    {"\n                "}
                    <input type={"text"} id={"f-contact"} name={"contact"} autocomplete={"email"} placeholder={"Where the registrar should call"} required={""} />
                    {"\n                "}
                    <p className={"field-error"} id={"err-contact"} aria-live={"polite"}>
                    </p>
                    {"\n              "}
                  </div>
                  {"\n              "}
                  <p className={"fee"} id={"fee"} aria-live={"polite"}>
                  </p>
                  {"\n              "}
                  <button type={"submit"} className={"btn"} id={"btn-request"}>
                    <span>
                      {"Request the loan"}
                    </span>
                  </button>
                  {"\n            "}
                </form>
                {"\n            "}
                <div className={"confirm"} id={"confirm"} hidden={""} tabIndex={"-1"}>
                  {"\n              "}
                  <p className={"confirm-work"}>
                    <span className={"red-dot"} aria-hidden={"true"}>
                    </span>
                    <span id={"confirm-work"}>
                    </span>
                  </p>
                  {"\n              "}
                  <p className={"confirm-line"} id={"confirm-line"}>
                  </p>
                  {"\n            "}
                </div>
                {"\n            "}
                <aside className={"next"} aria-label={"What happens next"}>
                  {"\n              "}
                  <h3>
                    {"What happens next"}
                  </h3>
                  {"\n              "}
                  <ol>
                    {"\n                "}
                    <li>
                      <span className={"num"}>
                        {"1"}
                      </span>
                      <p>
                        {"Our registrar calls you within the hour, from 7:00 to 23:00 Monaco time."}
                      </p>
                    </li>
                    {"\n                "}
                    <li>
                      <span className={"num"}>
                        {"2"}
                      </span>
                      <p>
                        {"You send your licence and passport and sign the loan agreement online. The deposit is held on your card."}
                      </p>
                    </li>
                    {"\n                "}
                    <li>
                      <span className={"num"}>
                        {"3"}
                      </span>
                      <p>
                        {"The car’s keeper brings it to you, walks round it with you and hands you the key."}
                      </p>
                    </li>
                    {"\n              "}
                  </ol>
                  {"\n            "}
                </aside>
                {"\n\n          "}
              </div>
              {"\n        "}
            </div>
            {"\n      "}
          </section>
          {"\n    "}
        </main>
  );
}

function SFooter() {
  return (
        <footer className={"foot"} id={"s-footer"}>
          {"\n      "}
          <p className={"foot-line"}>
            {"The collection is open"}
            <br />
            {"every evening,"}
            <br />
            {"by appointment."}
          </p>
          {"\n      "}
          <div className={"foot-cols"}>
            {"\n        "}
            <div>
              {"\n          "}
              <h3>
                {"Hours"}
              </h3>
              {"\n          "}
              <p>
                {"The registrar answers from 7:00 to 23:00, every day. Cars are delivered and collected in the same hours."}
              </p>
              {"\n        "}
            </div>
            {"\n        "}
            <div>
              {"\n          "}
              <h3>
                {"Cities"}
              </h3>
              {"\n          "}
              <p>
                {"Monaco, Geneva, Milan, Dubai and Miami. Your home, hotel, marina or private terminal."}
              </p>
              {"\n        "}
            </div>
            {"\n        "}
            <div>
              {"\n          "}
              <h3>
                {"Registrar"}
              </h3>
              {"\n          "}
              <p>
                <a href={"tel:+37798063636"}>
                  {"+377 98 06 36 36"}
                </a>
                <br />
                <a href={"mailto:registrar@veloceprive.com"}>
                  {"registrar@veloceprive.com"}
                </a>
              </p>
              {"\n        "}
            </div>
            {"\n      "}
          </div>
          {"\n      "}
          <p className={"foot-small"}>
            {"Veloce Privé, Monaco. A private collection, lent by the day. All fees in euros, taxes included."}
          </p>
          {"\n      "}
          <p className={"foot-credits"}>
            {"\n        Car models: the "}
            <a href={"https://threejs.org/examples/#webgl_materials_car"} target={"_blank"} rel={"noopener"}>
              {"Ferrari 458"}
            </a>
            {" by vicent091036, from the three.js examples.\n        The "}
            <a href={"https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf"} target={"_blank"} rel={"noopener"}>
              {"Porsche 911 Carrera 4S"}
            </a>
            {" by\n        "}
            <a href={"https://sketchfab.com/lionsharp"} target={"_blank"} rel={"noopener"}>
              {"Lionsharp Studios"}
            </a>
            {", under\n        "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"} target={"_blank"} rel={"noopener"}>
              {"CC BY-SA 4.0"}
            </a>
            {".\n        The "}
            <a href={"https://github.com/moizahmad418/aventador-3d-configurator"} target={"_blank"} rel={"noopener"}>
              {"Aventador"}
            </a>
            {" from moizahmad418’s Aventador configurator.\n        The "}
            <a href={"https://sketchfab.com/3d-models/lamborghini-gallardo-2010-ff0eb2242d0e42eb8b7034b4db639e56"} target={"_blank"} rel={"noopener"}>
              {"Lamborghini Gallardo"}
            </a>
            {" by\n        "}
            <a href={"https://sketchfab.com/temp0.crazy"} target={"_blank"} rel={"noopener"}>
              {"Artem P"}
            </a>
            {", the "}
            <a href={"https://sketchfab.com/3d-models/mclaren-senna-free-ea3e43a6eb004853a87fe9c58422eb96"} target={"_blank"} rel={"noopener"}>
              {"McLaren Senna"}
            </a>
            {" by\n        "}
            <a href={"https://sketchfab.com/BlackSnow02"} target={"_blank"} rel={"noopener"}>
              {"Black Snow"}
            </a>
            {" and the\n        "}
            <a href={"https://sketchfab.com/3d-models/bugatti-veyron-racing-car-unityunreal-8517e3271613487ca1cb37832ff54669"} target={"_blank"} rel={"noopener"}>
              {"Bugatti"}
            </a>
            {" by\n        "}
            <a href={"https://sketchfab.com/DevPoly3D"} target={"_blank"} rel={"noopener"}>
              {"DevPoly3D"}
            </a>
            {", from Sketchfab under\n        "}
            <a href={"https://creativecommons.org/licenses/by/4.0/"} target={"_blank"} rel={"noopener"}>
              {"CC BY 4.0"}
            </a>
            {". Repainted and adjusted for this page.\n      "}
          </p>
          {"\n    "}
        </footer>
  );
}

export default function VelocePage() {
  return (
    <>
      <A />
      <Div />
      <Nav />
      <Noscript />
      <NoLight />
      <Main />
      <SFooter />
    </>
  );
}
