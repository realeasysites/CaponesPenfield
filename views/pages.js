// Server-rendered pages for Capone's Italian Eatery — "The Family Business" mob-noir theme
let V = {};
const setVersions = v => { V = v; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tel = p => 'tel:+1' + String(p || '').replace(/\D/g, '').slice(-10);
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const short = t => String(t || '').replace(':00', '').replace(' ', ' ');
const slug = n => n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const REVIEWS = [
  ['Tried this place tonight for the first time. My mom is a picky eater and even she raved about her meal. Found our new favorite take out place!', 'Abby L.', 'PICKY EATER CONFESSES'],
  ['The pizza was Amazing! This will be my go to place! Accurate wait times and great staff!', 'Jackalyn I.', 'LOCAL SWEARS LOYALTY'],
  ['Fantastic food. A massive win for Penfield.', 'Riley C.', 'TOWN SCORES BIG WIN'],
  ['Highly recommend! Sub and pizza were fantastic as well as the staff!', 'Patrick B.', 'WITNESS TALKS'],
  ['Great spot for pizza and subs or anything they make. Always fresh and friendly staff.', 'Alex C.', 'SOURCES CONFIRM: ALWAYS FRESH'],
  ['Awesome pizza! Will be back for sure.', 'Kelly B.', 'SHE’LL BE BACK']
];

// mob names for each menu ledger
const ALIAS = {
  'Specialty Pizza': 'The Made Pies', 'Traditional Pizza': 'Plain & Simple', 'Hot Subs': 'The Heavy Hitters',
  'Cold Subs': 'Cold Cases', "Capone's Pasta": 'From the Back Kitchen', 'Huge Calzones': 'Stuffed & Sealed',
  'Salads': 'Clean Hands', 'Appetizers & Sides': 'Opening Moves', 'Desserts': 'Sweet Deals', 'Beverages': 'Wet Goods'
};

const fedora = `<svg class="fedora" viewBox="0 0 64 28" aria-hidden="true"><path fill="currentColor" d="M18 18c0-9 4-15 14-15s14 6 14 15c0 0-6-3-14-3s-14 3-14 3zm-16 3c6-2 16-4 30-4s24 2 30 4c-4 3-14 5-30 5S6 24 2 21z"/><path fill="#9b111e" d="M18.6 15.4c4-1.6 8.3-2.4 13.4-2.4s9.4.8 13.4 2.4l.3 2.2c-4.1-1.5-8.6-2.3-13.7-2.3s-9.6.8-13.7 2.3z"/></svg>`;
const rule = `<span class="rule" aria-hidden="true"><i></i><b>✦</b><i></i></span>`;

function to24(t) { const m = String(t).match(/(\d+):(\d+)\s*(AM|PM)/i); if (!m) return t; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return String(h).padStart(2, '0') + ':' + m[2]; }

function head(s, { title, desc, path = '/', bodyClass = '' }) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'Restaurant', name: "Capone's Italian Eatery",
    servesCuisine: ['Italian', 'Pizza', 'Deli'], priceRange: '$$', telephone: s.phone, email: s.email,
    address: { '@type': 'PostalAddress', streetAddress: '1811 Penfield Rd', addressLocality: 'Penfield', addressRegion: 'NY', postalCode: '14526', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: 43.1294792, longitude: -77.476628 },
    menu: '/menu', acceptsReservations: false, sameAs: [s.facebookUrl].filter(Boolean),
    openingHoursSpecification: DAYS.filter(d => s.hours?.[d]?.[0]).map(d => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: d[0].toUpperCase() + d.slice(1), opens: to24(s.hours[d][0]), closes: to24(s.hours[d][1]) }))
  };
  return `<!DOCTYPE html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0b0909">
<link rel="canonical" href="${esc(path)}">
<meta property="og:type" content="restaurant"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="/img/og.jpg">
<link rel="icon" href="/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,700;0,6..96,900;1,6..96,500;1,6..96,700&family=Oswald:wght@500;600;700&family=Courier+Prime:wght@400;700&family=Jost:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="/img/hero-pizza.webp">
<link rel="stylesheet" href="/css/site.css?v=${V['css/site.css']}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body class="${bodyClass}"><div class="grain" aria-hidden="true"></div>`;
}

function header(s, active) {
  const nav = [['/', 'Home', 'The Family'], ['/menu', 'Menu', 'The Books'], ['/catering', 'Catering', 'The Sit-Down'], ['/#joint', 'Find Us', 'The Joint']];
  return `${s.announcementOn && s.announcement ? `<div class="announce"><span class="tag">The word today</span><span>${esc(s.announcement)}</span></div>` : ''}
<header class="top">
  <div class="top-in">
    <a class="brand" href="/" aria-label="Capone's Italian Eatery home"><img src="/img/logo.png" alt="Capone's Italian Eatery — Pizza, Deli, Pasta" width="502" height="70"></a>
    <nav class="nav" aria-label="Main">${nav.map(([h, l, a]) => `<a href="${h}"${active === h ? ' aria-current="page"' : ''}><small>${a}</small>${l}</a>`).join('')}</nav>
    <div class="top-cta">
      <a class="status" data-status href="/#joint"><i></i><span>Hours</span></a>
      <a class="top-phone" href="${tel(s.phone)}" aria-label="Call Capone's at ${esc(s.phone)}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg>${esc(s.phone)}</a>
      <a class="btn btn-red" href="${esc(s.orderUrl)}" rel="noopener">Place an Order</a>
    </div>
    <button class="burger" aria-label="Open menu" aria-expanded="false" data-burger><span></span><span></span></button>
  </div>
  <div class="drawer" data-drawer>
    ${nav.map(([h, l, a]) => `<a href="${h}"><small>${a}</small>${l}</a>`).join('')}
    <a href="${esc(s.orderUrl)}" class="btn btn-red">Order Pickup</a>
    <a href="${esc(s.deliveryUrl)}" class="btn btn-ghost">Order Delivery</a>
    <a href="${tel(s.phone)}" class="btn btn-ghost">Make the Call · ${esc(s.phone)}</a>
  </div>
</header>`;
}

function footer(s) {
  return `<footer class="foot">
  <div class="foot-sign">
    ${fedora}
    <p class="foot-line">Capone’s never forgets a face.<em>Come back soon.</em></p>
  </div>
  <div class="foot-in">
    <div class="foot-brand">
      <img src="/img/logo.png" alt="Capone's Italian Eatery" width="502" height="70" loading="lazy">
      <p>New York–style pizza, deli &amp; pasta.<br>Family owned &amp; operated in Penfield.</p>
      <a class="fb" href="${esc(s.facebookUrl)}" rel="noopener" target="_blank" aria-label="Capone's on Facebook"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V14h2.7v8z"/></svg> Facebook</a>
    </div>
    <div>
      <h4>Headquarters</h4>
      <p>1811 Penfield Rd<br>Penfield, NY 14526<br><a href="${tel(s.phone)}">${esc(s.phone)}</a><br><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p>
    </div>
    <div>
      <h4>The Books</h4>
      <p><a href="/menu">Full menu</a><br><a href="${esc(s.orderUrl)}">Order pickup</a><br><a href="${esc(s.deliveryUrl)}">Order delivery</a><br><a href="/catering">Catering &amp; sheet pizzas</a></p>
    </div>
    <div>
      <h4>Family Perks</h4>
      <p><a href="${esc(s.rewardsUrl)}">Rewards</a><br><a href="${esc(s.giftCardsUrl)}">Gift cards</a><br><a href="${esc(s.appUrl)}">Get the app</a><br><a href="/#territory">Rochester location</a></p>
    </div>
  </div>
  <div class="foot-base">
    <span>© ${new Date().getFullYear()} The Dezio Group LLC · Capone's Italian Eatery</span>
    <a class="credit" href="https://getrealeasysites.com" rel="noopener" target="_blank">Website by Real Easy Sites</a>
  </div>
</footer>
<nav class="dock" aria-label="Quick actions">
  <a href="${tel(s.phone)}"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg>Call</a>
  <a href="/menu"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M4 4h16v2H4zm0 7h16v2H4zm0 7h10v2H4z"/></svg>Menu</a>
  <a class="go" href="${esc(s.orderUrl)}">Place an Order</a>
</nav>
<script>window.CAP_HOURS=${JSON.stringify(s.hours || {})};</script>
<script src="/js/site.js?v=${V['js/site.js']}" defer></script>
</body></html>`;
}

function hoursTable(s) {
  return `<table class="hours" data-hours>${DAYS.map(d => {
    const h = s.hours?.[d];
    return `<tr data-day="${d}"><th>${d[0].toUpperCase() + d.slice(1)}</th><td>${h && h[0] ? `${esc(short(h[0]))} – ${esc(short(h[1]))}` : 'Closed'}</td></tr>`;
  }).join('')}</table>`;
}

function itemRow(i) {
  return `<li class="item"><div class="item-top"><span class="item-name">${esc(i.name)}</span><span class="dots" aria-hidden="true"></span><span class="item-price">${esc(i.price)}</span></div>${i.description ? `<p>${esc(i.description)}</p>` : ''}</li>`;
}

function heroMedia(s) {
  const poster = s.heroPoster || '/img/hero-pizza.webp';
  const vid = s.heroVideo === 'none' ? '' : (s.heroVideo || '/video/hero-1080.mp4');
  const small = s.heroVideo ? vid : '/video/hero-720.mp4';
  return vid
    ? `<video class="hero-bg" data-hero-video data-src="${esc(vid)}" data-src-small="${esc(small)}" autoplay muted loop playsinline preload="none" poster="${esc(poster)}" aria-hidden="true"></video>`
    : `<img class="hero-bg kb" src="${esc(poster)}" alt="" aria-hidden="true" fetchpriority="high">`;
}

function home(s, menu) {
  const cat = n => (menu.find(c => c.name === n) || { items: [] }).items;
  const pick = (n, names) => names.map(x => cat(n).find(i => i.name === x)).filter(Boolean);
  const pies = pick('Specialty Pizza', ['The Antonia', 'The Paisan', 'Bronx Bomber', 'Vodka Sausage', 'Pollo Pazzo', 'Margherita']);
  const family = [
    ...pick('Hot Subs', ['The Greg Dezio']),
    ...pick('Cold Subs', ['The Dominic', 'The Nathalie', 'The Carmella']),
    ...pick('Specialty Pizza', ['The Antonia'])
  ];
  const hitters = [
    ...pick('Hot Subs', ['The Mobster', 'Big Milanese', 'Vodka Chicken Parm']),
    ...pick('Cold Subs', ['The Capone', 'Godfather'])
  ];
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
  return head(s, {
    title: "Capone's Italian Eatery | NYC-Style Pizza, Deli & Pasta in Penfield, NY",
    desc: "Capone's Italian Eatery at 1811 Penfield Rd — New York–style pizza, hot and cold subs, calzones, chicken riggies and red-sauce pasta. Order pickup or delivery, or book catering.",
    bodyClass: 'home'
  }) + header(s, '/') + `
<main id="main">
  <section class="hero">
    ${heroMedia(s)}
    <div class="smoke" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="blinds" aria-hidden="true"></div>
    <div class="hero-in">
      <p class="hero-pre"><span>Capone’s Italian Eatery</span><b>·</b><span>1811 Penfield Rd</span></p>
      <h1>Welcome to<em>the Family.</em></h1>
      <p class="lede">New York–style pizza, stacked deli subs and red-sauce pasta, made the old way in Penfield. Come hungry. Leave connected.</p>
      <div class="hero-actions">
        <a class="btn btn-red btn-lg" href="${esc(s.orderUrl)}">Place an Order</a>
        <a class="btn btn-ghost btn-lg" href="${esc(s.deliveryUrl)}">Get It Delivered</a>
      </div>
      <p class="hero-note"><span class="status-txt" data-today>Open daily for lunch &amp; dinner</span> · <a href="${tel(s.phone)}">Make the call: ${esc(s.phone)}</a></p>
    </div>
    <a class="scroll-cue" href="#gazette" aria-label="Scroll down"><span></span></a>
  </section>

  <section class="gazette" id="gazette" aria-labelledby="gz-h">
    <div class="paper">
      <header class="masthead">
        <p class="mast-top"><span>Vol. III · No. 1811</span><span>${esc(today)}</span><span>Price: Your Appetite</span></p>
        <h2 class="mast-name">The Penfield Gazette</h2>
        <p class="mast-sub">“All the News That’s Fit to Eat” · Extra Edition</p>
      </header>
      <h3 class="headline" id="gz-h">PIZZA JOINT ON PENFIELD ROAD HAS THE WHOLE TOWN TALKING</h3>
      <p class="deck">Locals spill the sauce on Capone’s — subs, pies and a staff “as friendly as family.” Our reporters got the quotes.</p>
      <div class="columns">${REVIEWS.map(([q, n, h]) => `
        <article class="clip"><h4>${esc(h)}</h4><p>${esc(q)}</p><cite>— ${esc(n)}, as told to the Gazette <span aria-label="5 stars">★★★★★</span></cite></article>`).join('')}
      </div>
    </div>
  </section>

  <section class="made" id="pies">
    <div class="evidence">
      <figure class="polaroid"><img src="/img/pepperoni.webp" alt="Capone's pepperoni pizza with fresh basil" width="1200" height="1200" loading="lazy"><figcaption>Exhibit A — the pepperoni</figcaption></figure>
      <figure class="polaroid p2"><img src="/img/cheese-pizza.webp" alt="A whole New York–style cheese pizza on the counter at Capone's" width="1200" height="1200" loading="lazy"><figcaption>Exhibit B — the plain cheese</figcaption></figure>
      <span class="evtag" aria-hidden="true">EVIDENCE<br><b>#1811</b></span>
    </div>
    <div class="ledger-card">
      <p class="kicker">The Made Pies</p>
      <h2>Twelve made pies.<em>Three sizes.</em></h2>
      <p class="sizes"><span>Medium <b>$21</b></span><span>XL <b>$30</b></span><span>Sheet <b>$43</b></span></p>
      <ul class="items">${pies.map(i => itemRow({ ...i, price: '' })).join('')}</ul>
      <div class="row-actions"><a class="btn btn-red" href="${esc(s.orderUrl)}">Order a pie</a><a class="arrow" href="/menu#specialty-pizza">See all twelve →</a></div>
    </div>
  </section>

  <section class="associates">
    <div class="assoc-head">
      ${fedora}
      <p class="kicker light center">Known Associates</p>
      <h2>Ask for ’em by name.</h2>
      <p>Capone’s is family owned and operated, and the family’s all over the menu. These are the files we keep closest.</p>
    </div>
    <div class="files">${family.map((i, k) => `
      <article class="file f${k}">
        <span class="clip-pin" aria-hidden="true"></span>
        <p class="file-no">File No. 00${k + 1}</p>
        <h3>${esc(i.name)}</h3>
        <dl>
          <dt>Line of work</dt><dd>${/Pizza/.test(i.category) ? 'Specialty pie' : (i.category === 'Hot Subs' ? 'Hot sub' : 'Cold sub')}</dd>
          <dt>Known for</dt><dd>${esc(i.description)}</dd>
          <dt>Price on the street</dt><dd>${esc(/Pizza/.test(i.category) ? 'from $21' : 'from ' + i.price.replace('+', ''))}</dd>
        </dl>
        <span class="stamp" aria-hidden="true">Made</span>
      </article>`).join('')}
    </div>
  </section>

  <section class="hitters">
    <div class="hitters-copy">
      <p class="kicker">The Heavy Hitters</p>
      <h2>Subs with a<em>reputation.</em></h2>
      <ul class="items">${hitters.map(i => itemRow(i)).join('')}</ul>
      <a class="arrow" href="/menu#hot-subs">The whole lineup →</a>
    </div>
    <div class="lineup" aria-label="Photo lineup of Capone's subs and bread">
      <div class="chart" aria-hidden="true">${['6′6″', '6′0″', '5′6″', '5′0″', '4′6″', '4′0″'].map(h => `<span>${h}</span>`).join('')}</div>
      <figure class="suspect"><img src="/img/caprese-sub.webp" alt="Fresh mozzarella, tomato and arugula sub with balsamic glaze" width="1100" height="1100" loading="lazy"><figcaption><b>No. 1</b> The Caprese</figcaption></figure>
      <figure class="suspect"><img src="/img/garlic-bread.webp" alt="Golden garlic bread loaves fresh out of the oven" width="1100" height="1100" loading="lazy"><figcaption><b>No. 2</b> Garlic Bread</figcaption></figure>
      <figure class="suspect"><img src="/img/bruschetta.webp" alt="Bruschetta with prosciutto, fresh mozzarella and arugula" width="1440" height="558" loading="lazy"><figcaption><b>No. 3</b> Bruschetta</figcaption></figure>
    </div>
  </section>

  <section class="sitdown">
    <img src="/img/bruschetta.webp" alt="" aria-hidden="true" width="1440" height="558" loading="lazy">
    <div class="sitdown-copy">
      <p class="kicker light">The Sit-Down · Catering</p>
      <h2>Planning a<em>big job?</em></h2>
      <p>Office lunches, game days, grad parties, holidays. Sheet pizzas, huge calzones and sub trays for the whole crew. Give us 24 hours and consider it handled.</p>
      <a class="btn btn-cream" href="/catering">Request a Sit-Down</a>
    </div>
  </section>

  ${s.billsOn === false ? '' : `<section class="gameday" id="game-day">
    <div class="gd-in">
      <div class="gd-copy">
        <p class="kicker light">Game Day · Go Bills</p>
        <h2>Sundays are<em>family business.</em></h2>
        <p>When the Bills are on, Penfield orders Capone’s. Sheet pizzas, wings and stacked subs for the whole living room. Order early — the kickoff rush is real.</p>
        <div class="gd-special"><span class="gd-tag">This week’s play</span><p>${esc(s.billsSpecial || 'Order sheets and wings ahead for kickoff. Pickup or delivery, ready when you are.')}</p></div>
        <div class="row-actions"><a class="btn btn-red btn-lg" href="${esc(s.orderUrl)}">Order for Game Day</a><a class="btn btn-ghost btn-lg" href="/catering">Feeding a big crowd?</a></div>
      </div>
      <figure class="playbook" aria-label="A chalkboard game plan that ends at pizza">
        <svg viewBox="0 0 420 320" aria-hidden="true">
          <g fill="none" stroke="#f4ecdb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity=".92">
            <path d="M20 250 H400" stroke-dasharray="2 12" opacity=".5"/>
            <circle cx="70" cy="200" r="16"/><circle cx="150" cy="215" r="16"/><circle cx="230" cy="200" r="16"/>
            <path d="M300 190 l24 24 m0 -24 l-24 24"/><path d="M110 120 l24 24 m0 -24 l-24 24"/><path d="M220 95 l24 24 m0 -24 l-24 24"/>
            <path d="M70 182 C 80 120, 140 90, 190 70 S 300 50, 330 80"/><path d="M322 70 l12 12 l-16 4"/>
            <path d="M150 197 C 160 160, 240 150, 280 130"/><path d="M272 124 l12 6 l-12 8"/>
            <path d="M230 182 C 250 150, 300 150, 340 120" stroke-dasharray="8 8"/>
          </g>
          <g transform="translate(330 58)"><circle r="40" fill="#e3a63b"/><circle r="31" fill="#f3d36b"/><circle cx="-12" cy="-8" r="6" fill="#b3261e"/><circle cx="12" cy="-4" r="6" fill="#b3261e"/><circle cx="0" cy="14" r="6" fill="#b3261e"/><circle cx="-14" cy="14" r="4" fill="#b3261e"/></g>
          <text x="210" y="300" fill="#f4ecdb" font-family="Special Elite, monospace" font-size="20" text-anchor="middle" opacity=".85">THE PLAY: EVERYBODY EATS</text>
        </svg>
      </figure>
    </div>
  </section>`}

  <section class="perks">
    <p class="kicker center">Join the Family</p>
    <div class="cards">
      <a class="member" href="${esc(s.rewardsUrl)}"><span class="m-top">Capone’s · Member</span><b>Rewards</b><span>Earn on every order. Eat free. The family takes care of its own.</span><span class="m-no">No. 0001 1811</span></a>
      <a class="member" href="${esc(s.appUrl)}"><span class="m-top">Capone’s · Direct Line</span><b>The App</b><span>Your usual, two taps away. No middleman.</span><span class="m-no">No. 0002 1811</span></a>
      <a class="member" href="${esc(s.giftCardsUrl)}"><span class="m-top">Capone’s · Favor</span><b>Gift Cards</b><span>Do somebody a favor. They’ll owe you one.</span><span class="m-no">No. 0003 1811</span></a>
    </div>
  </section>

  <section class="boss" id="boss">
    <div class="boss-copy">
      ${fedora}
      <p class="kicker light">Straight From the Boss</p>
      <h2>Bryan’s in the kitchen.<em>And on Facebook.</em></h2>
      <p>Owner Bryan Dezio posts what’s coming out of the oven, the specials and the behind-the-counter action. Follow the boss so you’re first to know.</p>
      <a class="btn btn-red btn-lg" href="${esc(s.bossUrl || 'https://www.facebook.com/bryan.dezio')}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V14h2.7v8z"/></svg>Follow Bryan on Facebook</a>
    </div>
    ${(() => {
      const posts = (Array.isArray(s.fbPosts) ? s.fbPosts : []).map(u => String(u).trim()).filter(u => /^https:\/\/(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//.test(u)).slice(0, 3);
      if (!posts.length) return `<a class="boss-card" href="${esc(s.bossUrl || 'https://www.facebook.com/bryan.dezio')}" target="_blank" rel="noopener"><figure class="polaroid still"><img src="/img/hero-pizza.webp" alt="Fresh pepperoni pie on the counter at Capone's" width="1920" height="1080" loading="lazy"><figcaption>Fresh off the boss’s feed →</figcaption></figure></a>`;
      return `<div class="boss-posts n${posts.length}">${posts.map(u => {
        const vid = /\/(videos|reel|watch)|fb\.watch/.test(u);
        const src = `https://www.facebook.com/plugins/${vid ? 'video' : 'post'}.php?href=${encodeURIComponent(u)}&show_text=${vid ? 'false' : 'true'}&width=380`;
        return `<div class="boss-post${vid ? ' vid' : ''}"><iframe src="${esc(src)}" title="Post from Bryan Dezio on Facebook" loading="lazy" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe></div>`;
      }).join('')}</div>`;
    })()}
  </section>

  <section class="joint" id="joint">
    <div class="joint-card">
      <p class="kicker">The Joint</p>
      <h2>1811 Penfield Road</h2>
      <p class="addr">Penfield, NY 14526 · easy parking right out front</p>
      <p class="now" data-now></p>
      <h3 class="hours-h">When the joint’s open</h3>
      ${hoursTable(s)}
      <div class="row-actions">
        <a class="btn btn-red" href="https://www.google.com/maps/dir/?api=1&destination=1811+Penfield+Rd+Penfield+NY+14526" rel="noopener" target="_blank">Get Directions</a>
        <a class="btn btn-ghost-dark" href="${tel(s.phone)}">${esc(s.phone)}</a>
      </div>
    </div>
    <div class="joint-map">
      <iframe title="Map to Capone's Italian Eatery" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Capone's+Italian+Eatery,+1811+Penfield+Rd,+Penfield,+NY+14526&z=15&output=embed"></iframe>
    </div>
    <div class="joint-fb">
      <p class="kicker">Word on the Street</p>
      <div class="fb-frame" data-fb data-href="${esc(s.facebookUrl)}">
        <a class="btn btn-ghost-dark" href="${esc(s.facebookUrl)}" target="_blank" rel="noopener">See today’s posts on Facebook</a>
      </div>
    </div>
  </section>

  <section class="territory" id="territory">
    <div>
      <p class="kicker light">The Territory</p>
      <h2>Capone’s Rochester</h2>
      <p>Same family, second address. 12 Cooper Rd, Rochester, NY 14617 · <a href="tel:+15856481039">(585) 648-1039</a></p>
    </div>
    <a class="btn btn-cream" href="${esc(s.rochesterOrderUrl)}">Order from Rochester</a>
  </section>
</main>` + footer(s);
}

function menu(s, cats) {
  return head(s, {
    title: "Menu | Capone's Italian Eatery, Penfield NY",
    desc: "Full menu for Capone's Italian Eatery in Penfield: specialty pizzas, build-your-own pies, hot and cold subs, chicken riggies, calzones, salads, wings and desserts.",
    path: '/menu', bodyClass: 'menu-body'
  }) + header(s, '/menu') + `
<main id="main" class="menu-page">
  <section class="menu-hero">
    <div class="blinds" aria-hidden="true"></div>
    <p class="hero-pre"><span>Capone’s · Penfield</span><b>·</b><span>Keep this between us</span></p>
    <h1>The Books</h1>
    <p class="lede">Every pie, sub and plate we make, all in one ledger. Order online for pickup or delivery and earn rewards on every order.</p>
    <div class="hero-actions center"><a class="btn btn-red btn-lg" href="${esc(s.orderUrl)}">Place an Order</a><a class="btn btn-ghost btn-lg" href="${tel(s.phone)}">Call ${esc(s.phone)}</a></div>
  </section>
  <nav class="menu-tabs" aria-label="Menu sections"><div>${cats.map(c => `<a href="#${slug(c.name)}">${esc(c.name)}</a>`).join('')}</div></nav>
  <div class="ledger">
    ${cats.map((c, k) => `
    <section class="menu-sec" id="${slug(c.name)}">
      <header><span class="num">Ledger ${String(k + 1).padStart(2, '0')}${ALIAS[c.name] ? ` · “${esc(ALIAS[c.name])}”` : ''}</span><h2>${esc(c.name)}</h2>${c.note ? `<p>${esc(c.note)}</p>` : ''}</header>
      <ul class="items">${c.items.map(i => itemRow(i)).join('')}</ul>
    </section>`).join('')}
  </div>
  <p class="menu-fine">Prices for pickup at 1811 Penfield Rd. Menu and prices can change — the online ordering menu is always current. Allergies? Call <a href="${tel(s.phone)}">${esc(s.phone)}</a> before you order.</p>
</main>` + footer(s);
}

function catering(s, { sent, error, values = {} } = {}) {
  const v = k => esc(values[k] || '');
  const opt = (name, list) => list.map(o => `<option${values[name] === o ? ' selected' : ''}>${esc(o)}</option>`).join('');
  return head(s, {
    title: "Catering | Capone's Italian Eatery, Penfield NY",
    desc: "Catering from Capone's Italian Eatery in Penfield, NY: sheet pizzas, sub trays, huge calzones and pans of pasta for offices, parties and game days.",
    path: '/catering', bodyClass: 'cater-body'
  }) + header(s, '/catering') + `
<main id="main" class="cater">
  <section class="cater-hero">
    <img class="hero-bg" src="/img/cheese-pizza.webp" alt="" aria-hidden="true">
    <div class="blinds" aria-hidden="true"></div>
    <div class="cater-hero-in">
      <p class="hero-pre"><span>Catering</span><b>·</b><span>Penfield &amp; Rochester</span></p>
      <h1>The Sit-Down.<em>We feed the whole crew.</em></h1>
      <p class="lede">From an office lunch for ten to a grad party for fifty, Capone’s sheets, subs and pasta travel well and disappear fast. Give us 24 hours’ notice and we’ll handle the rest.</p>
    </div>
  </section>
  <section class="cater-grid">
    <div class="cater-list">
      <p class="kicker">What the crew usually orders</p>
      <h2>Crowd favorites</h2>
      <ul class="items">
        ${itemRow({ name: 'Sheet pizza — build your own', price: '$33', description: 'Your sauce, your toppings. The game-day default.' })}
        ${itemRow({ name: 'Specialty sheet pizza', price: '$43', description: 'The Antonia, Paisan, Bronx Bomber, Vodka Sausage and more.' })}
        ${itemRow({ name: 'Huge calzones', price: '$20', description: 'Taste of Italy, Three Cheese, Buffalo Chicken and more.' })}
        ${itemRow({ name: 'Sub trays', price: 'Call', description: 'Hot cutlet subs and cold deli subs, cut and arranged.' })}
        ${itemRow({ name: 'Pasta by the pan', price: 'Call', description: 'Chicken riggies, vodka chicken parm, broccoli chicken Alfredo.' })}
        ${itemRow({ name: 'Wings & garlic knots', price: 'Call', description: 'Because somebody always asks.' })}
      </ul>
      <dl class="faq">
        <dt>How much notice do you need?</dt><dd>24 hours for catering orders. Same-day big orders — call and we’ll do our best.</dd>
        <dt>Is there a minimum?</dt><dd>No minimum for catering or delivery.</dd>
        <dt>Plates and napkins?</dt><dd>Not included by default — just ask when we call you back.</dd>
        <dt>Dietary needs?</dt><dd>We’ll do our best with allergies and restrictions. Call us to talk it through.</dd>
      </dl>
    </div>
    <div class="dossier">
      <span class="clip-pin" aria-hidden="true"></span>
      ${sent ? `<div class="thanks"><span class="stamp big">Received</span><h2>Message received.</h2><p>We’ll be in touch shortly to go over the details. Can’t wait? Call <a href="${tel(s.phone)}">${esc(s.phone)}</a>.</p><a class="btn btn-red" href="/catering">Send another</a></div>` : `
      <form method="post" action="/catering" novalidate>
        <p class="file-no">Form C-1811 · Request for a Sit-Down</p>
        <h2>Tell us the job.</h2>
        <p class="form-sub">Fill in the basics. We’ll call you back to build the order.</p>
        ${error ? `<p class="form-err" role="alert">${esc(error)}</p>` : ''}
        <label>Name<input name="name" required autocomplete="name" value="${v('name')}"></label>
        <div class="two"><label>Phone<input name="phone" type="tel" required autocomplete="tel" value="${v('phone')}"></label>
        <label>Email <small>(optional)</small><input name="email" type="email" autocomplete="email" value="${v('email')}"></label></div>
        <div class="two"><label>Date of the job<input name="event_date" type="date" value="${v('event_date')}"></label>
        <label>Size of the crew<select name="guests">${opt('guests', ['10–20', '20–30', '30–40', '40–50', '50+', 'Under 10'])}</select></label></div>
        <div class="two"><label>Occasion<select name="occasion">${opt('occasion', ['Office lunch', 'Party / celebration', 'Game day', 'Holiday', 'Graduation', 'Other'])}</select></label>
        <label>Location<select name="location">${opt('location', ['Penfield', 'Rochester'])}</select></label></div>
        <label>The details<textarea name="details" rows="4" placeholder="e.g. 3 sheets, a sub tray, pickup at noon">${v('details')}</textarea></label>
        <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
        <button class="btn btn-red btn-lg" type="submit">Send the Request</button>
        <p class="fine">Strictly between us. We only use this to call you back about your order.</p>
      </form>`}
    </div>
  </section>
</main>` + footer(s);
}

function notFound(s) {
  return head(s, { title: "Not found | Capone's Italian Eatery", desc: '', bodyClass: 'nf-body' }) + header(s, '') +
    `<main class="nf"><span class="stamp big">Missing</span><h1>This page skipped town.</h1><p>Nobody’s seen it. Let’s get you back to the good stuff.</p><div class="hero-actions center"><a class="btn btn-red" href="/menu">See the menu</a><a class="btn btn-ghost-dark" href="/">Home</a></div></main>` + footer(s);
}

function adminShell(body) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Capone's Dashboard</title><link rel="icon" href="/img/favicon.png">
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Bodoni+Moda:ital,opsz,wght@1,6..96,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/admin.css?v=${V['css/admin.css']}"></head><body>${body}</body></html>`;
}
function login(err) {
  return adminShell(`<form class="login" method="post" action="/admin/login">
    <img src="/img/logo.png" alt="Capone's" width="300"><h1>Dashboard</h1>
    ${err ? `<p class="err">${esc(err)}</p>` : ''}
    <label>Password<input type="password" name="password" autofocus autocomplete="current-password" required></label>
    <button>Sign in</button></form>`);
}
function admin() {
  return adminShell(`<header class="bar"><img src="/img/logo.png" alt="Capone's" height="30"><nav>
    <button data-tab="inq" class="on">Catering requests <span data-count></span></button><button data-tab="menu">Menu</button><button data-tab="info">Hours &amp; links</button></nav>
    <form method="post" action="/admin/logout"><button class="out">Sign out</button></form></header>
  <main><section data-panel="inq"></section><section data-panel="menu" hidden></section><section data-panel="info" hidden></section></main>
  <div class="toast" data-toast></div>
  <script src="/js/admin.js?v=${V['js/admin.js']}"></script>`);
}

module.exports = { setVersions, home, menu, catering, notFound, login, admin };
