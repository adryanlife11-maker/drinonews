import { posts } from "./posts.js";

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

const renderPost = (post) => `
        <article class="card glass" data-glow>
          <div class="card-top">
            <span class="tag">${escapeHtml(post.tag)}</span>
            <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.text)}</p>
        </article>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>You VS Drino - News</title>
<meta name="description" content="News and updates for You VS Drino, a Roblox survival game in the spirit of You VS Homer and BEAR (Alpha).">
<meta name="theme-color" content="#57b3e8">
<meta name="color-scheme" content="light">
<style>
  :root {
    --navy: #052b45;
    --navy-soft: #295a78;
    --radius: 26px;
    --ease: cubic-bezier(.22, 1.14, .36, 1);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    min-height: 100vh;
    padding: 96px 0 40px;
    font: 16px/1.6 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Arial, sans-serif;
    color: var(--navy);
    background: #57b3e8;
    overflow-x: hidden;
  }
  a { color: #064d78; }

  /* Sky: soft blue light behind the glass. */
  .bg {
    position: fixed;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    background:
      radial-gradient(70% 55% at 12% 6%, #a5e2fb 0%, rgba(165, 226, 251, 0) 62%),
      radial-gradient(55% 50% at 88% 16%, #6fcaf0 0%, rgba(111, 202, 240, 0) 64%),
      radial-gradient(70% 60% at 50% 108%, #1f6ea8 0%, rgba(31, 110, 168, 0) 68%),
      linear-gradient(165deg, #58b4e3 0%, #3690cb 46%, #1b67a0 100%);
  }
  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(46px);
    opacity: .75;
    will-change: transform;
  }
  .b1 {
    width: 46vmax; height: 46vmax; left: -12vmax; top: -14vmax;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, #cdefff 45%, rgba(160, 224, 255, 0) 72%);
    opacity: .55;
    animation: drift1 26s ease-in-out infinite alternate;
  }
  .b2 {
    width: 38vmax; height: 38vmax; right: -10vmax; top: 4vmax;
    background: radial-gradient(circle at 40% 35%, #eafaff 0%, #9fe3ff 40%, rgba(110, 200, 245, 0) 72%);
    animation: drift2 32s ease-in-out infinite alternate;
  }
  .b3 {
    width: 52vmax; height: 52vmax; left: 18vmax; bottom: -26vmax;
    background: radial-gradient(circle at 50% 40%, #bfefff 0%, #6ec6f5 45%, rgba(40, 130, 190, 0) 74%);
    animation: drift3 38s ease-in-out infinite alternate;
  }
  @keyframes drift1 {
    from { transform: translate3d(0, 0, 0) scale(1); }
    to { transform: translate3d(6vmax, 5vmax, 0) scale(1.12); }
  }
  @keyframes drift2 {
    from { transform: translate3d(0, 0, 0) scale(1.05); }
    to { transform: translate3d(-7vmax, 4vmax, 0) scale(.95); }
  }
  @keyframes drift3 {
    from { transform: translate3d(0, 0, 0) scale(1); }
    to { transform: translate3d(4vmax, -6vmax, 0) scale(1.15); }
  }

  .wrap { width: min(1040px, 100% - 32px); margin: 0 auto; }
  main, footer { position: relative; }

  /* Glass: the browser blurs and saturates the real page behind it.
     Then a light tint, a bright top edge and a soft inner shadow
     give the Liquid Glass shape. */
  .glass {
    position: relative;
    border-radius: var(--radius);
    border: 1px solid rgba(255, 255, 255, .58);
    background:
      radial-gradient(130% 100% at 10% -10%, rgba(255, 255, 255, .58) 0%, rgba(255, 255, 255, 0) 58%),
      linear-gradient(150deg, rgba(255, 255, 255, .64) 0%, rgba(255, 255, 255, .48) 48%, rgba(255, 255, 255, .56) 100%);
    -webkit-backdrop-filter: blur(28px) saturate(150%) brightness(1.04);
    backdrop-filter: blur(28px) saturate(150%) brightness(1.04);
    box-shadow:
      0 20px 42px -20px rgba(6, 50, 84, .55),
      0 2px 8px rgba(6, 50, 84, .14),
      inset 0 1px 0 rgba(255, 255, 255, .92),
      inset 0 -14px 26px -18px rgba(9, 60, 96, .35);
  }
  /* Bright rim: light hits the top left and falls away to the bottom right. */
  .glass::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(140deg, rgba(255, 255, 255, .98), rgba(255, 255, 255, .12) 36%, rgba(255, 255, 255, .06) 64%, rgba(255, 255, 255, .72));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
    pointer-events: none;
  }
  /* No blur support: more white, so the text stays easy to read. */
  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .glass {
      background: linear-gradient(150deg, rgba(255, 255, 255, .82), rgba(255, 255, 255, .7));
    }
  }
  @media (prefers-reduced-transparency: reduce) {
    .glass {
      background: linear-gradient(150deg, rgba(255, 255, 255, .88), rgba(255, 255, 255, .8));
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
  }

  /* Top bar */
  .bar {
    position: fixed;
    top: 14px;
    left: 14px;
    right: 14px;
    margin: 0 auto;
    z-index: 50;
    max-width: 1040px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 8px 7px 18px;
    border-radius: 999px;
  }
  .brand {
    font: 700 15px/1.2 -apple-system, BlinkMacSystemFont, "SF Pro Text", Arial, sans-serif;
    letter-spacing: -.01em;
    color: var(--navy);
    text-decoration: none;
    white-space: nowrap;
  }
  nav { display: flex; align-items: center; gap: 2px; }
  nav a {
    padding: 8px 14px;
    border-radius: 999px;
    font: 500 13px/1 -apple-system, BlinkMacSystemFont, "SF Pro Text", Arial, sans-serif;
    color: #0a3f61;
    text-decoration: none;
    transition: background .25s var(--ease), box-shadow .25s var(--ease), transform .2s var(--ease);
  }
  nav a:hover { background: rgba(255, 255, 255, .5); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9); }
  nav a:active { transform: scale(.95); }
  nav a.on { background: rgba(255, 255, 255, .72); box-shadow: inset 0 1px 0 #fff, 0 1px 4px rgba(6, 50, 84, .12); }

  /* Hero */
  .hero { padding: 34px 6px 26px; }
  .chip {
    display: inline-block;
    margin: 0 0 16px;
    padding: 7px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, .34);
    border: 1px solid rgba(255, 255, 255, .7);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    backdrop-filter: blur(14px) saturate(160%);
    font: 600 11px/1 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: #083b5b;
  }
  h1 {
    margin: 0;
    font: 700 clamp(42px, 8.4vw, 78px)/1.02 -apple-system, BlinkMacSystemFont, "SF Pro Display", Arial, sans-serif;
    letter-spacing: -.035em;
    color: #fff;
    text-shadow: 0 2px 5px rgba(4, 48, 78, .45), 0 12px 34px rgba(4, 48, 78, .38);
  }
  .lede {
    max-width: 54ch;
    margin: 14px 0 0;
    font-size: 17px;
    color: rgba(255, 255, 255, .97);
    text-shadow: 0 1px 3px rgba(5, 45, 74, .55), 0 8px 22px rgba(5, 45, 74, .35);
  }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, .8);
    background: linear-gradient(160deg, rgba(255, 255, 255, .85), rgba(255, 255, 255, .45));
    box-shadow: inset 0 1px 0 #fff, 0 10px 22px -10px rgba(6, 50, 84, .5);
    -webkit-backdrop-filter: blur(16px) saturate(170%);
    backdrop-filter: blur(16px) saturate(170%);
    font: 600 14px/1 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    color: #073a5a;
    text-decoration: none;
    transition: transform .22s var(--ease), box-shadow .22s var(--ease), filter .22s var(--ease);
  }
  .btn:hover { transform: translateY(-1px) scale(1.02); box-shadow: inset 0 1px 0 #fff, 0 16px 28px -12px rgba(6, 50, 84, .6); }
  .btn:active { transform: scale(.96); }
  .btn.solid {
    color: #fff;
    border-color: rgba(255, 255, 255, .5);
    background: linear-gradient(160deg, #59c0f2 0%, #2183c6 60%, #17669e 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .65), 0 14px 26px -12px rgba(4, 45, 75, .75);
    text-shadow: 0 1px 2px rgba(3, 40, 66, .4);
  }

  /* Notice */
  .notice {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 18px;
    border-radius: 20px;
    margin-bottom: 26px;
    font-size: 14px;
    color: #0a3450;
  }
  .bang {
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 50%;
    background: linear-gradient(160deg, #63c9f6, #1c73b0);
    color: #fff;
    font: 700 12px/1 Arial, sans-serif;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7);
  }
  .notice strong { color: #06395a; }

  /* Sections */
  section { padding-bottom: 26px; }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin: 0 6px 14px;
  }
  h2 {
    margin: 0;
    font: 600 13px/1.2 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, .95);
    text-shadow: 0 1px 6px rgba(6, 60, 96, .35);
  }
  .head .count { font-size: 12px; color: rgba(255, 255, 255, .8); }

  .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
  .two { display: grid; gap: 16px; grid-template-columns: 1.3fr 1fr; align-items: start; }

  .card {
    padding: 20px 22px;
    transition: transform .3s var(--ease), box-shadow .3s var(--ease);
    overflow: hidden;
  }
  .card[data-glow]:hover { transform: translateY(-3px); box-shadow: 0 26px 50px -18px rgba(6, 50, 84, .55), 0 2px 8px rgba(6, 50, 84, .14), inset 0 1px 0 rgba(255, 255, 255, .92); }
  /* Soft light that follows the pointer. */
  .card::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(360px circle at var(--mx, 30%) var(--my, 0%), rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 62%);
    opacity: 0;
    transition: opacity .4s var(--ease);
    pointer-events: none;
  }
  .card[data-glow]:hover::after { opacity: 1; }
  .card > * { position: relative; z-index: 1; }

  .card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .tag {
    padding: 5px 11px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, .8);
    background: linear-gradient(160deg, rgba(255, 255, 255, .78), rgba(255, 255, 255, .4));
    box-shadow: inset 0 1px 0 #fff;
    font: 600 10px/1.2 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: #0b4a70;
  }
  .card time { font-size: 12px; color: #2f5f7d; }
  .card h3 {
    margin: 12px 0 8px;
    font: 600 20px/1.25 -apple-system, BlinkMacSystemFont, "SF Pro Display", Arial, sans-serif;
    letter-spacing: -.01em;
    color: #06324f;
  }
  .card p { margin: 0 0 10px; font-size: 14.5px; color: #1f4c68; }
  .card p:last-child { margin-bottom: 0; }
  .card b { color: #06324f; }

  .facts { margin: 0; display: grid; gap: 10px; }
  .facts div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, .45);
  }
  .facts div:last-child { border-bottom: 0; padding-bottom: 0; }
  .facts dt { font-size: 11px; letter-spacing: .09em; text-transform: uppercase; color: #2f5f7d; }
  .facts dd { margin: 0; font: 600 13px/1.5 -apple-system, BlinkMacSystemFont, Arial, sans-serif; color: #063b5b; text-align: right; }

  .links { margin: 0; padding: 0; list-style: none; }
  .links li { margin-bottom: 8px; }
  .links li:last-child { margin-bottom: 0; }
  .links a { font-size: 14px; }

  footer {
    width: min(1040px, 100% - 32px);
    margin: 6px auto 0;
    padding: 18px 6px 26px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 18px;
    font-size: 12px;
    color: rgba(255, 255, 255, .85);
  }
  footer a { color: #fff; }

  /* Content eases in on load. */
  @keyframes rise {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: none; }
  }
  .card > * { animation: rise .5s var(--ease) both; }

  @media (max-width: 760px) {
    .two { grid-template-columns: 1fr; }
    body { padding-top: 88px; }
    nav a { padding: 7px 10px; font-size: 12px; }
    .bar { padding: 6px 6px 6px 14px; }
    h1 { font-size: clamp(36px, 11vw, 52px); }
    .lede { font-size: 15px; }
  }
  @media (max-width: 460px) {
    .brand { font-size: 13px; }
    nav a { padding: 6px 8px; font-size: 11px; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .blob { animation: none; }
    .card > * { animation: none; }
    .btn, .card, nav a { transition: none; }
  }
</style>
</head>
<body>
  <div class="bg" aria-hidden="true">
    <span class="blob b1"></span>
    <span class="blob b2"></span>
    <span class="blob b3"></span>
  </div>

  <header class="bar glass">
    <a class="brand" href="/">You VS Drino</a>
    <nav>
      <a class="on" href="#news">News</a>
      <a href="#about">About</a>
      <a href="${escapeHtml(ROBLOX_URL)}">Play</a>
      <a href="${escapeHtml(DISCORD_URL)}">Discord</a>
    </nav>
  </header>

  <main class="wrap">
    <div class="hero">
      <p class="chip">Survival &middot; Roblox</p>
      <h1>You VS Drino</h1>
      <p class="lede">One hunter, a map full of hiding spots. Survive until the timer runs out, or become Drino and find everyone. Made in the spirit of You VS Homer, and BEAR (Alpha) before it.</p>
      <div class="actions">
        <a class="btn solid" href="${escapeHtml(ROBLOX_URL)}">Play now</a>
        <a class="btn" href="${escapeHtml(DISCORD_URL)}">Discord</a>
      </div>
    </div>

    <div class="notice glass">
      <span class="bang">!</span>
      <p><strong>Heads up:</strong> game data resets when the Recode Update goes live. Drinz, skins and progress start again at zero.</p>
    </div>

    <section id="news">
      <div class="head">
        <h2>Latest news</h2>
        <span class="count">${posts.length} posts</span>
      </div>
      <div class="grid">
${posts.map(renderPost).join("\n")}
      </div>
    </section>

    <section id="about">
      <div class="head">
        <h2>About the game</h2>
      </div>
      <div class="two">
        <article class="card glass">
          <h3>Hide, run, survive</h3>
          <p><b>You VS Drino</b> is an asymmetric survival game. Each round, one player becomes Drino. The rest hide, run and try to last until the timer runs out.</p>
          <p>The idea comes from <b>You VS Homer</b>, which itself comes from <b>BEAR (Alpha)</b>: a group of players against one hunter, on a map full of dark corners.</p>
        </article>
        <article class="card glass">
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
    </section>
  </main>

  <footer>
    <span>&copy; 2026 You VS Drino</span>
    <span><a href="#news">News</a> &middot; <a href="${escapeHtml(DISCORD_URL)}">Discord</a> &middot; <a href="${escapeHtml(ROBLOX_URL)}">Roblox</a></span>
  </footer>

  <script>
  // Soft light follows the pointer on each news card.
  document.querySelectorAll("[data-glow]").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var box = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((event.clientX - box.left) / box.width) * 100 + "%");
      card.style.setProperty("--my", ((event.clientY - box.top) / box.height) * 100 + "%");
    });
  });
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=60",
      },
    });
  },
};
