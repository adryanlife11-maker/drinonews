import { posts } from "./posts.js";
// Tab icon, kept as base64 so the Worker serves it without extra files.
import { FAVICON_B64 } from "./favicon.js";
import { ARROW_CURSOR, HAND_CURSOR } from "./cursors.js";
import { SOUND_B64 } from "./sound.js";
import { FONT_B64 } from "./font.js";

const favicon = Uint8Array.from(atob(FAVICON_B64), (c) => c.charCodeAt(0));
// The click sound from the repo, served as /switch.mp3.
const sound = Uint8Array.from(atob(SOUND_B64), (c) => c.charCodeAt(0));
// Arimo Bold, served as /arimo-bold.woff2.
const font = Uint8Array.from(atob(FONT_B64), (c) => c.charCodeAt(0));

// Change these two links when you have the real ones.
const ROBLOX_URL = "#";
const DISCORD_URL = "#";

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const formatDate = (iso) => {
  const date = new Date(iso + "T00:00:00Z");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

// Snow falls behind the panels. Everything else stays flat black.

const renderPost = (post) => `
        <article class="card" data-glow>
          <div class="card-top">
            <span class="tag${post.tag === "Holiday" ? " tag-holiday" : ""}">${escapeHtml(post.tag)}</span>
            <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.text)}</p>
        </article>`;

const styles = `  @font-face {
    font-family: "Arimo";
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url("/arimo-bold.woff2") format("woff2");
  }
  /* You VS Homer style game HUD: dark panels, thick colored outlines,
     heavy uppercase text. The only motion on a button is its outline
     getting thicker on hover. */
  :root {
    /* Every colour is at full value: pure black, pure white, 255 red,
       255 yellow, 255 green, 255 blue, 255 purple. */
    --ink: #000000;
    --panel: #000000;
    --line: #333333;
    --text: #ffffff;
    --muted: #999999;
    /* Red is the main theme colour. */
    --red: #ff0000;
    --green: #00ff00;
    --purple: #8000ff;
    --radius: 5px;
    --font: "Arimo", "Segoe UI", Arial, sans-serif;
    --heavy: "Arimo", "Segoe UI", Arial, sans-serif;
    /* Thin horizontal lines, like the inside of the game buttons.
       --tint is the outline colour written as "r, g, b", so the lines
       are always a darker shade of that colour over the black fill. */
    --tint: 255, 255, 255;
    --scan-a: .09;
    --scan-soft-a: .06;
    /* Button vignette: the stroke colour at the edges, fading to
       nothing in the middle. */
    --vig-a: .85;
    --scan: repeating-linear-gradient(0deg, rgba(var(--tint), var(--scan-a)) 0 2px, rgba(0, 0, 0, 0) 2px 7px);
    --scan-soft: repeating-linear-gradient(0deg, rgba(var(--tint), var(--scan-soft-a)) 0 2px, rgba(0, 0, 0, 0) 2px 7px);
  }
  /* Build the lines on the element itself, so they use that element's
     own --tint. A --tint set on a child does not reach :root. */
  .glass, nav a, .chip, .btn, .jolly, .notice, .board, .card, .tag, .timer li {
    --scan: repeating-linear-gradient(0deg, rgba(var(--tint), var(--scan-a)) 0 2px, rgba(0, 0, 0, 0) 2px 7px);
    --scan-soft: repeating-linear-gradient(0deg, rgba(var(--tint), var(--scan-soft-a)) 0 2px, rgba(0, 0, 0, 0) 2px 7px);
    --vig: radial-gradient(120% 120% at 50% 50%, rgba(var(--tint), 0) 22%, rgba(var(--tint), var(--vig-a)) 82%);
  }
  * { box-sizing: border-box; }
  /* The two pointers from the reference, tip on the hotspot. */
  html { scroll-behavior: smooth; cursor: ${ARROW_CURSOR}; }
  a[href], .btn, nav a, button, summary, label[for] { cursor: ${HAND_CURSOR}; }
  body {
    margin: 0;
    min-height: 100vh;
    padding: 92px 0 40px;
    font: 15.5px/1.6 var(--font);
    color: var(--text);
    background: var(--ink);
    overflow-x: hidden;
  }
  a { color: var(--red); }

  /* Night sky behind the game panels, with snow. */
  .bg {
    position: fixed;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    background: var(--ink);
  }
  /* Snow: two layers of small white dots that loop with no jump. */
  .snow {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: calc(100% + 220px);
    pointer-events: none;
    background-repeat: repeat;
    will-change: transform;
  }
  .s1 {
    background-image:
      radial-gradient(circle at 18% 24%, rgba(255, 255, 255, .62) 0 1.7px, rgba(255, 255, 255, 0) 2.2px),
      radial-gradient(circle at 62% 12%, rgba(255, 255, 255, .5) 0 1.3px, rgba(255, 255, 255, 0) 1.8px),
      radial-gradient(circle at 84% 58%, rgba(255, 255, 255, .58) 0 2px, rgba(255, 255, 255, 0) 2.6px),
      radial-gradient(circle at 36% 72%, rgba(255, 255, 255, .44) 0 1.4px, rgba(255, 255, 255, 0) 1.9px),
      radial-gradient(circle at 8% 88%, rgba(255, 255, 255, .5) 0 1.5px, rgba(255, 255, 255, 0) 2px);
    background-size: 190px 190px;
    animation: snow 13s linear infinite;
  }
  .s2 {
    background-image:
      radial-gradient(circle at 45% 18%, rgba(255, 255, 255, .32) 0 1px, rgba(255, 255, 255, 0) 1.5px),
      radial-gradient(circle at 76% 44%, rgba(255, 255, 255, .26) 0 1.2px, rgba(255, 255, 255, 0) 1.7px),
      radial-gradient(circle at 22% 66%, rgba(255, 255, 255, .3) 0 1px, rgba(255, 255, 255, 0) 1.4px);
    background-size: 120px 120px;
    animation: snow 26s linear infinite;
  }
  @keyframes snow {
    from { transform: translate3d(0, -190px, 0); }
    to { transform: translate3d(0, 0, 0); }
  }
  .wrap { width: min(1060px, 100% - 28px); margin: 0 auto; }
  main, footer { position: relative; }

  /* Panel: dark plate with a thin edge and a heavy top highlight,
     the same shape the game menus use. */
  .glass {
    position: relative;
    --tint: 255, 255, 255;
    --vig-a: .35;
    border-radius: var(--radius);
    border: 2px solid var(--line);
    background-color: var(--panel);
    background-image: var(--scan-soft), var(--vig);
    box-shadow: inset 0 0 0 1px #000, 0 0 0 1px #000;
  }

  /* Top bar */
  .bar {
    position: fixed;
    top: 12px;
    left: 12px;
    right: 12px;
    margin: 0 auto;
    z-index: 50;
    max-width: 1060px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 8px 7px 14px;
    border-radius: 6px;
  }
  .brand {
    font: 700 14px/1.2 var(--heavy);
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #ffffff;
    -webkit-text-stroke: 4px var(--red);
    paint-order: stroke fill;
    text-decoration: none;
    white-space: nowrap;
  }
  /* "Drino" is red, so its outline is white. A red outline on red
     letters cannot be read. */
  .brand span { color: var(--red); -webkit-text-stroke-color: #ffffff; }
  nav { display: flex; align-items: center; gap: 6px; }
  nav a {
    --tint: 255, 255, 255;
    --vig-a: .4;
    padding: 9px 12px;
    border-radius: 4px;
    border: 2px solid var(--line);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    font: 700 11.5px/1 var(--heavy);
    letter-spacing: .07em;
    text-transform: uppercase;
    color: #ffffff;
    text-decoration: none;
    text-shadow: 0 2px 0 #000;
  }
  /* Same rule as the buttons: only the outline gets thicker. */
  nav a:hover {
    color: #ffffff;
    --tint: 255, 255, 255;
    --scan-a: .24;
    border-color: #ffffff;
    box-shadow: 0 0 0 2px #ffffff;
  }
  nav a.on {
    color: var(--red);
    --tint: 255, 0, 0;
    --scan-a: .5;
    border-color: var(--red);
    background-color: #000000;
    box-shadow: 0 0 0 2px var(--red);
  }

  /* Hero */
  .hero { padding: 28px 2px 22px; }
  .chip {
    --tint: 255, 0, 0;
    --scan-a: .5;
    --vig-a: .8;
    display: inline-block;
    margin: 0 0 14px;
    padding: 7px 12px;
    border-radius: 4px;
    border: 2px solid var(--red);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    color: var(--red);
    font: 700 10.5px/1 var(--heavy);
    letter-spacing: .12em;
    text-transform: uppercase;
    text-shadow: 0 2px 0 #000;
    box-shadow: inset 0 0 0 1px #000;
  }
  h1 {
    margin: 0;
    font: 700 clamp(38px, 8vw, 74px)/.98 var(--heavy);
    letter-spacing: -.015em;
    text-transform: uppercase;
    color: #ffffff;
    -webkit-text-stroke: 6px var(--red);
    paint-order: stroke fill;
  }
  .lede {
    max-width: 56ch;
    margin: 15px 0 0;
    font-size: 16px;
    color: #ffffff;
  }
  .lede b { color: #ffffff; }
  .actions { display: flex; flex-wrap: wrap; align-items: stretch; gap: 10px; margin-top: 24px; }
  .actions > * { flex: 0 0 auto; }

  /* Buttons: a dark block with a colored outline. On hover the outline
     gets thicker (border 2px plus a 2px ring). No press animation. */
  .btn {
    --e: var(--red);
    --tint: 255, 0, 0;
    --scan-a: .55;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 18px;
    border-radius: var(--radius);
    border: 3px solid var(--e);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    color: #ffffff;
    -webkit-text-stroke: 3px var(--ts, var(--red));
    paint-order: stroke fill;
    font: 700 13px/1.1 var(--heavy);
    letter-spacing: .07em;
    text-transform: uppercase;
    text-decoration: none;
    box-shadow: inset 0 0 0 1px #000;
  }
  .btn:hover {
    box-shadow: inset 0 0 0 1px #000, 0 0 0 3px var(--e);
  }
  .btn:focus-visible,
  nav a:focus-visible,
  .card:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 3px;
  }
  .btn.solid { --e: var(--red); --ts: var(--red); }
  .btn.white { --e: #ffffff; --ts: #cccccc; --tint: 255, 255, 255; --scan-a: .16; --vig-a: .5; }
  .btn.purple { --e: var(--purple); --ts: var(--purple); --tint: 128, 0, 255; }

  /* Red countdown pill. */
  .jolly {
    --tint: 255, 0, 0;
    --scan-a: .45;
    --vig-a: .8;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--radius);
    border: 2px solid var(--red);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    text-shadow: 0 2px 0 #000;
    box-shadow: inset 0 0 0 1px #000;
    font: 700 12.5px/1 var(--heavy);
    letter-spacing: .05em;
    text-transform: uppercase;
    color: var(--red);
  }
  .jolly .spark {
    font: 700 13px/1 Arial, sans-serif;
    color: var(--red);
  }

  /* Notice */
  .notice {
    --tint: 255, 0, 0;
    --scan-soft-a: .28;
    --vig-a: .5;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 18px;
    border-radius: var(--radius);
    border: 3px solid var(--red);
    background-color: #000000;
    background-image: var(--scan-soft), var(--vig);
    box-shadow: inset 0 0 0 1px #000, 0 0 0 1px #000;
    margin-bottom: 26px;
    font-size: 14px;
    color: #ffffff;
  }
  .bang {
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 4px;
    border: 2px solid #ffffff;
    background: #ff0000;
    color: #ffffff;
    font: 700 13px/1 var(--heavy);
    text-shadow: 0 2px 0 #000;
    box-shadow: inset 0 0 0 1px #000;
  }
  .notice strong { color: #ffffff; }
  .notice a { color: var(--red); }

  /* Sections */
  section { padding-bottom: 26px; }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin: 0 4px 12px;
  }
  h2 {
    margin: 0;
    font: 700 13px/1.2 var(--heavy);
    letter-spacing: .14em;
    text-transform: uppercase;
    color: #ffffff;
    -webkit-text-stroke: 4px var(--red);
    paint-order: stroke fill;
  }
  .head .count { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
  .head h2 .star-mark { margin-right: 6px; color: var(--red); }

  .grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
  .two { display: grid; gap: 14px; grid-template-columns: 1.3fr 1fr; align-items: start; }

  /* The store frame that holds the tiles. */
  .board {
    --tint: 255, 0, 0;
    --scan-soft-a: .28;
    --vig-a: .5;
    padding: 10px;
    border-radius: 7px;
    border: 3px solid var(--red);
    background-color: #000000;
    background-image: var(--scan-soft), var(--vig);
    box-shadow: inset 0 0 0 1px #000, 0 0 0 1px #000;
  }

  .card {
    --tint: 255, 255, 255;
    --scan-a: .12;
    --vig-a: .3;
    padding: 18px 20px;
    border-radius: var(--radius);
    border: 2px solid var(--line);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    box-shadow: inset 0 0 0 1px #000;
    overflow: hidden;
  }
  /* The tile outline gets thicker when the pointer is on it. */
  .card[data-glow]:hover {
    --tint: 255, 0, 0;
    --scan-a: .45;
    --vig-a: .45;
    border-color: var(--red);
    box-shadow: inset 0 0 0 1px #000, 0 0 0 2px var(--red);
  }

  .card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .tag {
    --tint: 255, 0, 0;
    --scan-a: .5;
    --vig-a: .7;
    padding: 5px 9px;
    border-radius: 4px;
    border: 2px solid var(--red);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    color: #ffffff;
    text-shadow: 0 2px 0 #000;
    font: 700 9.5px/1.2 var(--heavy);
    letter-spacing: .1em;
    text-transform: uppercase;
  }
  /* Holiday posts get a green edge. */
  .tag-holiday { --tint: 0, 255, 0; border-color: var(--green); background-color: #000000; color: #ffffff; }
  .card time { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .card h3 {
    margin: 12px 0 8px;
    font: 700 17px/1.2 var(--heavy);
    letter-spacing: .01em;
    text-transform: uppercase;
    color: #ffffff;
    -webkit-text-stroke: 4px var(--red);
    paint-order: stroke fill;
  }
  .card p { margin: 0 0 10px; font-size: 14.5px; color: #ffffff; }
  .card p:last-child { margin-bottom: 0; }
  .card b { color: #ffffff; }

  .facts { margin: 0; display: grid; gap: 6px; }
  .facts div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 0;
    border-bottom: 1px solid var(--line);
  }
  .facts div:last-child { border-bottom: 0; }
  .facts dt { font: 700 10px/1.6 var(--heavy); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
  .facts dd { margin: 0; font: 700 13px/1.5 var(--font); color: var(--red); text-align: right; }

  .links { margin: 12px 0 0; padding: 0; list-style: none; }
  .links li { margin-bottom: 6px; }
  .links li:last-child { margin-bottom: 0; }
  .links a { font-size: 13.5px; font-weight: 700; }

  footer {
    width: min(1060px, 100% - 28px);
    margin: 6px auto 0;
    padding: 18px 4px 26px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 18px;
    font-size: 12px;
    color: var(--muted);
  }
  footer a { color: #ffffff; }

  /* Countdown page: four dark panels with big numbers. */
  .timer {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin: 26px 0 0;
    padding: 0;
    list-style: none;
  }
  .timer li {
    --tint: 255, 0, 0;
    --scan-a: .45;
    --vig-a: .6;
    padding: 16px 8px 14px;
    text-align: center;
    border-radius: var(--radius);
    border: 3px solid var(--red);
    background-color: #000000;
    background-image: var(--scan), var(--vig);
    box-shadow: inset 0 0 0 1px #000;
  }
  .timer li:hover {
    border-color: var(--red);
    box-shadow: inset 0 0 0 1px #000, 0 0 0 3px var(--red);
  }
  .timer b {
    display: block;
    font: 700 clamp(28px, 7vw, 50px)/1 var(--heavy);
    font-variant-numeric: tabular-nums;
    color: #ffffff;
    -webkit-text-stroke: 6px var(--red);
    paint-order: stroke fill;
  }
  .timer span {
    display: block;
    margin-top: 9px;
    font: 700 10px/1 var(--heavy);
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--red);
  }
  #cd-when { margin-top: 18px; }
  @media (max-width: 560px) {
    .timer { gap: 7px; }
    .timer li { padding: 13px 4px 11px; }
    .timer b { font-size: clamp(22px, 8.4vw, 32px); -webkit-text-stroke-width: 4px; }
  }

  @media (max-width: 820px) {
    .two { grid-template-columns: 1fr; }
    body { padding-top: 84px; }
    .bar { padding: 7px 7px 7px 12px; }
    nav { gap: 4px; }
    nav a { padding: 7px 8px; font-size: 10.5px; letter-spacing: .04em; }
    .brand { font-size: 12.5px; }
    .lede { font-size: 15px; }
  }
  @media (max-width: 520px) {
    body { padding-top: 134px; }
    .bar { flex-wrap: wrap; justify-content: center; border-radius: 8px; }
    .brand { flex: 1 0 100%; text-align: center; }
    nav { flex-wrap: wrap; justify-content: center; }
    /* Full-width blocks in a column, like the menu column in the game. */
    .actions { display: grid; grid-template-columns: 1fr; gap: 8px; }
    .actions > * { width: 100%; }
    .btn { padding: 11px 8px; font-size: 12px; letter-spacing: .05em; }
    /* The red pill takes the full row so its text stays on one line. */
    .jolly { grid-column: 1 / -1; justify-content: center; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .snow { animation: none; }
    .snow { opacity: .6; }
  }
`;

// One shell for every page: head, tab icon, night sky, snow and the game style.
const shell = (title, description, active, body, script) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#000000">
<meta name="color-scheme" content="dark">
<link rel="icon" type="image/webp" href="/favicon.webp">
<link rel="shortcut icon" href="/favicon.webp">
<link rel="apple-touch-icon" href="/favicon.webp">
<style>${styles}</style>
</head>
<body>
  <div class="bg" aria-hidden="true">
    <span class="snow s1"></span>
    <span class="snow s2"></span>
  </div>
  <header class="bar glass">
    <a class="brand" href="/">You VS <span>Drino</span></a>
    <nav>
      <a${active === "news" ? ' class="on"' : ""} href="/">News</a>
      <a${active === "countdown" ? ' class="on"' : ""} href="/countdown">Countdown</a>
      <a href="/#about">About</a>
      <a href="${escapeHtml(ROBLOX_URL)}">Play</a>
      <a href="${escapeHtml(DISCORD_URL)}">Discord</a>
    </nav>
  </header>
  ${body}
  <footer>
    <span>&copy; 2026 You VS Drino &middot; Merry Christmas</span>
    <span><a href="/">News</a> &middot; <a href="/countdown">Countdown</a> &middot; <a href="${escapeHtml(DISCORD_URL)}">Discord</a></span>
  </footer>
  <script>${script}</script>
</body>
</html>`;

// The home page.
const homeBody = `
  <main class="wrap">
    <div class="hero">
      <p class="chip">&#10052; Christmas 2026 &middot; Survival &middot; Roblox</p>
      <h1>You VS Drino</h1>
      <p class="lede">One hunter, a map full of hiding spots. Survive until the timer runs out, or become Drino and find everyone. Made in the spirit of You VS Homer, and BEAR (Alpha) before it.</p>
      <div class="actions">
        <a class="btn solid" href="${escapeHtml(ROBLOX_URL)}">Play now</a>
        <a class="btn white" href="/countdown">Recode countdown</a>
        <a class="btn purple" href="${escapeHtml(DISCORD_URL)}">Discord</a>
        <p class="jolly"><span class="spark">&#9733;</span><span id="xmas-days">Christmas 2026</span></p>
      </div>
    </div>

    <div class="notice glass">
      <span class="bang">!</span>
      <p><strong>Heads up:</strong> game data resets when the Recode Update goes live on December 22, at 18:00 Bahia time. Drinz, skins and progress start again at zero. <a href="/countdown">See the countdown</a>.</p>
    </div>

    <section id="news">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>Latest news</h2>
        <span class="count">${posts.length} posts</span>
      </div>
      <div class="board">
        <div class="grid">
${posts.map(renderPost).join("\n")}
        </div>
      </div>
    </section>

    <section id="about">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>About the game</h2>
      </div>
      <div class="board">
        <div class="two">
        <article class="card">
          <h3>Hide, run, survive</h3>
          <p><b>You VS Drino</b> is an asymmetric survival game. Each round, one player becomes Drino. The rest hide, run and try to last until the timer runs out.</p>
          <p>The idea comes from <b>You VS Homer</b>, which itself comes from <b>BEAR (Alpha)</b>: a group of players against one hunter, on a map full of dark corners.</p>
        </article>
        <article class="card">
          <h3>Game info</h3>
          <dl class="facts">
            <div><dt>Status</dt><dd>Recode in progress</dd></div>
            <div><dt>Platform</dt><dd>Roblox</dd></div>
            <div><dt>Mode</dt><dd>Survive or hunt</dd></div>
            <div><dt>Next update</dt><dd>Recode + Christmas '26</dd></div>
          </dl>
          <ul class="links">
            <li><a href="${escapeHtml(ROBLOX_URL)}">Play on Roblox</a></li>
            <li><a href="${escapeHtml(DISCORD_URL)}">Discord server</a></li>
          </ul>
        </article>
        </div>
      </div>
    </section>
  </main>
`;

// The countdown page: one big timer for the Recode Update.
const countdownBody = `
  <main class="wrap">
    <div class="hero">
      <p class="chip">&#10052; December 22 &middot; Christmas 2026</p>
      <h1>Recode Update</h1>
      <p class="lede">The Recode Update and the Christmas '26 event go live on <b>December 22, 2026</b>, at <b>18:00</b> in Bahia, Brazil time. New code, a new UI, and a fresh start for everyone.</p>
      <ul class="timer" id="cd-timer" aria-label="Time left until the Recode Update">
        <li><b id="cd-days">--</b><span>Days</span></li>
        <li><b id="cd-hours">--</b><span>Hours</span></li>
        <li><b id="cd-minutes">--</b><span>Minutes</span></li>
        <li><b id="cd-seconds">--</b><span>Seconds</span></li>
      </ul>
      <p class="jolly" id="cd-when"><span class="spark">&#9733;</span><span id="cd-when-text">December 22, 2026 &middot; 18:00 Bahia time</span></p>
      <div class="actions">
        <a class="btn solid" href="${escapeHtml(ROBLOX_URL)}">Play on Roblox</a>
        <a class="btn white" href="/">Back to news</a>
        <a class="btn purple" href="${escapeHtml(DISCORD_URL)}">Discord</a>
      </div>
    </div>

    <div class="notice glass">
      <span class="bang">!</span>
      <p><strong>Fresh start:</strong> Drinz, skins and progress reset to zero when the update goes live. Nothing carries over.</p>
    </div>

    <section id="details">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>What to expect</h2>
      </div>
      <div class="board">
        <div class="two">
        <article class="card" data-glow>
          <h3>New code, new UI</h3>
          <p>The Recode Update replaces the old code and the old UI. Menus, rounds and the shop get a full rebuild.</p>
          <p>The Christmas '26 event starts with it: winter map, festive skins and limited rewards for the holiday.</p>
        </article>
        <article class="card" data-glow>
          <h3>Launch time</h3>
          <dl class="facts">
            <div><dt>Date</dt><dd>December 22, 2026</dd></div>
            <div><dt>Bahia (UTC-3)</dt><dd>18:00</dd></div>
            <div><dt>Your time</dt><dd id="cd-local">--</dd></div>
            <div><dt>Update</dt><dd>Recode + Christmas '26</dd></div>
          </dl>
        </article>
        </div>
      </div>
    </section>
  </main>
`;

// Small page scripts, shared by both pages.
const uiScript = `
  // The click sound from the repo plays on every link and button.
  (function () {
    var base = null;
    function click() {
      try {
        if (!base) {
          base = new Audio("/switch.mp3");
          base.preload = "auto";
        }
        // A copy per click, so fast clicks do not cut each other off.
        var one = base.cloneNode();
        one.volume = 0.55;
        var played = one.play();
        if (played && played.catch) played.catch(function () {});
      } catch (err) {}
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a, button")) click();
    }, true);
  })();

  // Days left until Christmas, in UTC.
  (function () {
    var out = document.getElementById("xmas-days");
    if (!out) return;
    var now = new Date();
    var year = now.getUTCFullYear();
    var today = Date.UTC(year, now.getUTCMonth(), now.getUTCDate());
    var xmas = Date.UTC(year, 11, 25);
    if (today > Date.UTC(year, 11, 26)) xmas = Date.UTC(year + 1, 11, 25);
    var days = Math.round((xmas - today) / 86400000);
    out.textContent = days === 0
      ? "Christmas is today"
      : days + (days === 1 ? " day to Christmas" : " days to Christmas");
  })();

`;

// Time left until December 22, 2026, 18:00 in Bahia, Brazil (UTC-3).
const countdownScript = `
  (function () {
    var end = Date.UTC(2026, 11, 22, 21, 0, 0);
    var box = document.getElementById("cd-timer");
    var days = document.getElementById("cd-days");
    var hours = document.getElementById("cd-hours");
    var mins = document.getElementById("cd-minutes");
    var secs = document.getElementById("cd-seconds");
    var text = document.getElementById("cd-when-text");
    var local = document.getElementById("cd-local");
    if (!days) return;
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    if (local) {
      local.textContent = new Date(end).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    }
    var timer = 0;
    var tick = function () {
      var left = end - Date.now();
      if (left <= 0) {
        if (box) box.hidden = true;
        if (text) text.textContent = "The Recode Update is live";
        clearInterval(timer);
        return;
      }
      var total = Math.floor(left / 1000);
      days.textContent = pad(Math.floor(total / 86400));
      hours.textContent = pad(Math.floor((total % 86400) / 3600));
      mins.textContent = pad(Math.floor((total % 3600) / 60));
      secs.textContent = pad(total % 60);
    };
    tick();
    timer = setInterval(tick, 1000);
  })();
` + uiScript;

const html = shell(
  "You VS Drino - News",
  "News and updates for You VS Drino, a Roblox survival game in the spirit of You VS Homer and BEAR (Alpha).",
  "news",
  homeBody,
  uiScript
);

const countdownHtml = shell(
  "Recode Update countdown - You VS Drino",
  "Countdown to the You VS Drino Recode Update and the Christmas 2026 event, December 22 at 18:00 in Bahia, Brazil time.",
  "countdown",
  countdownBody,
  countdownScript
);

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/favicon.webp" || url.pathname === "/favicon.ico") {
      return new Response(favicon, {
        headers: {
          "content-type": "image/webp",
          "cache-control": "public, max-age=604800",
        },
      });
    }

    if (url.pathname === "/arimo-bold.woff2") {
      return new Response(font, {
        headers: {
          "content-type": "font/woff2",
          "cache-control": "public, max-age=604800",
        },
      });
    }

    if (url.pathname === "/switch.mp3") {
      return new Response(sound, {
        headers: {
          "content-type": "audio/mpeg",
          "cache-control": "public, max-age=604800",
        },
      });
    }

    const body =
      url.pathname === "/countdown" || url.pathname === "/countdown/"
        ? countdownHtml
        : url.pathname === "/" || url.pathname === "/index.html"
          ? html
          : null;

    if (!body) {
      return new Response("Not found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    return new Response(body, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=60",
      },
    });
  },
};
