import { posts } from "./posts.js";
// Tab icon, kept as base64 so the Worker serves it without extra files.
import { FAVICON_B64 } from "./favicon.js";

const favicon = Uint8Array.from(atob(FAVICON_B64), (c) => c.charCodeAt(0));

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

// Christmas decorations: a light garland, gold stars and snowflakes.
const lightColors = [
  ["#ffd76a", "rgba(255, 209, 96, .8)"],
  ["#ff7b8a", "rgba(255, 110, 130, .7)"],
  ["#8ef0b0", "rgba(120, 235, 165, .65)"],
  ["#9fdcff", "rgba(140, 216, 255, .7)"],
];

const garland = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  const y = (Math.sin(Math.PI * t) * 24).toFixed(1);
  const [color, glow] = lightColors[i % lightColors.length];
  return `<span class="bulb" style="left:${(t * 100).toFixed(2)}%;--y:${y};--d:${(i * 0.27).toFixed(2)}s;--c:${color};--g:${glow}"></span>`;
}).join("");

const sparkles = Array.from({ length: 16 }, (_, i) => {
  const left = ((i * 61 + 7) % 94) + 3;
  const top = ((i * 37 + 13) % 90) + 2;
  const size = i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 2;
  return `<span class="star-dot" style="left:${left}%;top:${top}%;--s:${size}px;--d:${(i * 0.63).toFixed(2)}s"></span>`;
}).join("");

const FLAKE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" aria-hidden="true">
      <g><path d="M12 2v20M12 2l2.6 3.1M12 2 9.4 5.1M12 22l2.6-3.1M12 22l-2.6-3.1"/></g>
      <g transform="rotate(60 12 12)"><path d="M12 2v20M12 2l2.6 3.1M12 2 9.4 5.1M12 22l2.6-3.1M12 22l-2.6-3.1"/></g>
      <g transform="rotate(120 12 12)"><path d="M12 2v20M12 2l2.6 3.1M12 2 9.4 5.1M12 22l2.6-3.1M12 22l-2.6-3.1"/></g>
    </svg>`;

const renderPost = (post) => `
        <article class="card glass" data-glow>
          <div class="card-top">
            <span class="tag${post.tag === "Holiday" ? " tag-holiday" : ""}">${escapeHtml(post.tag)}</span>
            <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.text)}</p>
        </article>`;

const styles = `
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

  /* Sky: soft winter light behind the glass.
     Cold white light at the top, a warm gold glow on the right,
     a quiet evergreen glow low on the page. */
  .bg {
    position: fixed;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    background:
      radial-gradient(62% 52% at 10% 4%, rgba(231, 248, 255, .95) 0%, rgba(231, 248, 255, 0) 62%),
      radial-gradient(46% 42% at 90% 10%, rgba(255, 240, 206, .55) 0%, rgba(255, 240, 206, 0) 64%),
      radial-gradient(56% 46% at 84% 94%, rgba(26, 124, 92, .42) 0%, rgba(26, 124, 92, 0) 68%),
      radial-gradient(70% 58% at 46% 108%, #1d6494 0%, rgba(29, 100, 148, 0) 70%),
      linear-gradient(168deg, #63bde9 0%, #3e97cd 44%, #1b5a8c 100%);
  }
  /* Snow: two layers of small white dots. The dot pattern repeats,
     so the layers can fall in a loop with no jump. */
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
      radial-gradient(circle at 18% 24%, rgba(255, 255, 255, .95) 0 1.7px, rgba(255, 255, 255, 0) 2.2px),
      radial-gradient(circle at 62% 12%, rgba(255, 255, 255, .8) 0 1.3px, rgba(255, 255, 255, 0) 1.8px),
      radial-gradient(circle at 84% 58%, rgba(255, 255, 255, .9) 0 2px, rgba(255, 255, 255, 0) 2.6px),
      radial-gradient(circle at 36% 72%, rgba(255, 255, 255, .75) 0 1.4px, rgba(255, 255, 255, 0) 1.9px),
      radial-gradient(circle at 8% 88%, rgba(255, 255, 255, .85) 0 1.5px, rgba(255, 255, 255, 0) 2px);
    background-size: 190px 190px;
    animation: snow 13s linear infinite;
  }
  .s2 {
    background-image:
      radial-gradient(circle at 45% 18%, rgba(255, 255, 255, .6) 0 1px, rgba(255, 255, 255, 0) 1.5px),
      radial-gradient(circle at 76% 44%, rgba(255, 255, 255, .5) 0 1.2px, rgba(255, 255, 255, 0) 1.7px),
      radial-gradient(circle at 22% 66%, rgba(255, 255, 255, .55) 0 1px, rgba(255, 255, 255, 0) 1.4px);
    background-size: 120px 120px;
    animation: snow 26s linear infinite;
  }
  @keyframes snow {
    from { transform: translate3d(0, -190px, 0); }
    to { transform: translate3d(0, 0, 0); }
  }
  /* Gold stars twinkle in the sky. */
  .sparkles { position: absolute; inset: 0; pointer-events: none; }
  .star-dot {
    position: absolute;
    width: var(--s);
    height: var(--s);
    margin: calc(var(--s) / -2);
    border-radius: 50%;
    background: #fff9e2;
    box-shadow: 0 0 8px 1px rgba(255, 246, 210, .9), 0 0 18px 4px rgba(255, 226, 150, .45);
    opacity: .3;
    animation: starPulse 4.6s ease-in-out infinite;
    animation-delay: var(--d);
  }
  @keyframes starPulse {
    0%, 100% { opacity: .22; transform: scale(.8); }
    50% { opacity: .95; transform: scale(1.15); }
  }
  /* A few large snowflakes turn slowly behind the glass. */
  .flakes { position: absolute; inset: 0; pointer-events: none; }
  .flake {
    position: absolute;
    color: rgba(255, 255, 255, .6);
    filter: drop-shadow(0 0 7px rgba(214, 244, 255, .75));
    animation: flakeSpin 64s linear infinite;
  }
  .flake svg { display: block; width: 100%; height: 100%; }
  @keyframes flakeSpin { to { transform: rotate(360deg); } }
  .fl1 { top: 6%; left: 3%; width: 64px; height: 64px; opacity: .5; }
  .fl2 { top: 20%; right: 5%; width: 96px; height: 96px; opacity: .36; animation-duration: 88s; animation-direction: reverse; }
  .fl3 { top: 54%; left: 9%; width: 44px; height: 44px; opacity: .45; animation-duration: 52s; }
  .fl4 { top: 70%; right: 13%; width: 72px; height: 72px; opacity: .4; animation-duration: 78s; animation-direction: reverse; }
  .fl5 { top: 90%; left: 44%; width: 52px; height: 52px; opacity: .42; animation-duration: 60s; }
  .fl6 { top: 38%; left: 62%; width: 34px; height: 34px; opacity: .5; animation-duration: 46s; animation-direction: reverse; }
  /* Light garland: small bulbs hang from a thin line. */
  .garland { position: relative; height: 58px; margin: 4px 6px 22px; }
  .garland::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 1px;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, .55) 5%, rgba(255, 255, 255, .55) 95%, rgba(255, 255, 255, 0));
  }
  .bulb {
    position: absolute;
    top: calc(var(--y) * 1px);
    margin-left: -5px;
    width: 10px;
    height: 13px;
    border-radius: 50% 50% 46% 46%;
    background: radial-gradient(circle at 36% 28%, #fffef7 0 1.5px, var(--c) 2.5px 62%, rgba(0, 0, 0, .2) 100%);
    box-shadow: 0 0 7px 1px var(--g), 0 0 16px 3px var(--g);
    opacity: .8;
    animation: twinkle 3.8s ease-in-out infinite;
    animation-delay: var(--d);
  }
  .bulb::before {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 100%;
    width: 1px;
    height: calc(var(--y) * 1px);
    background: rgba(255, 255, 255, .45);
  }
  @keyframes twinkle {
    0%, 100% { opacity: .55; }
    50% { opacity: 1; }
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
    transition: background .25s var(--ease), box-shadow .25s var(--ease), transform .42s cubic-bezier(.34, 1.56, .64, 1);
  }
  nav a:hover { background: rgba(255, 255, 255, .5); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9); transform: translateY(-1px) scale(1.04); }
  nav a:active { transform: scale(.9); transition-duration: .1s, .1s, .1s; }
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

  /* Buttons copy the iOS 26 interactive glass feel: a fast squash, then a springy wobble. */
  .btn {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, .8);
    background: linear-gradient(160deg, rgba(255, 255, 255, .85), rgba(255, 255, 255, .45));
    --sh: 0 10px 22px -10px rgba(6, 50, 84, .5);
    box-shadow: inset 0 1px 0 #fff, var(--sh);
    -webkit-backdrop-filter: blur(16px) saturate(170%);
    backdrop-filter: blur(16px) saturate(170%);
    font: 600 14px/1 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    color: #073a5a;
    text-decoration: none;
    overflow: hidden;
    transform: translate3d(0, 0, 0) scale(1);
    transform-origin: 50% 50%;
    transition: transform .52s cubic-bezier(.34, 1.56, .64, 1), box-shadow .3s var(--ease), filter .3s var(--ease);
    will-change: transform;
  }
  /* Light that spreads from the finger, as interactive Liquid Glass does. */
  .btn::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(80px circle at var(--px, 50%) var(--py, 50%), rgba(255, 255, 255, .9), rgba(255, 255, 255, 0) 72%);
    opacity: 0;
    transition: opacity .3s var(--ease);
    pointer-events: none;
  }
  /* Shimmer that runs across the glass on touch. */
  .btn::before {
    content: "";
    position: absolute;
    inset: -4px;
    z-index: -1;
    border-radius: inherit;
    background: linear-gradient(105deg, rgba(255, 255, 255, 0) 34%, rgba(255, 255, 255, .85) 50%, rgba(255, 255, 255, 0) 66%);
    transform: translateX(-150%) skewX(-14deg);
    opacity: 0;
    pointer-events: none;
  }
  .btn:hover {
    transform: translate3d(0, -2px, 0) scale(1.045);
    --sh: 0 22px 36px -12px rgba(6, 50, 84, .65);
    filter: brightness(1.04);
  }
  .btn:hover::after { opacity: .5; }
  .btn:hover::before,
  .btn:active::before { opacity: 1; animation: sheen .8s cubic-bezier(.3, .7, .2, 1) both; }
  /* Press: very fast squash, no overshoot on the way down. */
  .btn:active {
    transform: translate3d(0, 1px, 0) scale(.9);
    --sh: 0 6px 12px -8px rgba(6, 50, 84, .55);
    filter: brightness(1.02);
    transition: transform .12s cubic-bezier(.32, .94, .6, 1), box-shadow .12s linear, filter .12s linear;
  }
  .btn:active::after { opacity: .9; }
  /* Release: exaggerated jelly wobble, added by the script below. */
  .btn.pop { animation: jelly .72s cubic-bezier(.34, 1.56, .64, 1) both; }
  .btn.solid {
    color: #fff;
    border-color: rgba(255, 255, 255, .55);
    background: linear-gradient(160deg, #f26a7d 0%, #cf2f45 58%, #a51f34 100%);
    --sh: 0 14px 26px -12px rgba(96, 12, 30, .8);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7), var(--sh);
    text-shadow: 0 1px 2px rgba(80, 8, 24, .45);
  }
  .btn.solid:hover { --sh: 0 26px 40px -12px rgba(96, 12, 30, .9); }
  .btn.solid:active { --sh: 0 6px 12px -8px rgba(96, 12, 30, .85); }

  @keyframes sheen {
    from { transform: translateX(-150%) skewX(-14deg); }
    to { transform: translateX(150%) skewX(-14deg); }
  }
  @keyframes jelly {
    0% { transform: translate3d(0, 1px, 0) scale(.9); }
    32% { transform: translate3d(0, -2px, 0) scale(1.08, .93); }
    56% { transform: translate3d(0, 1px, 0) scale(.965, 1.035); }
    78% { transform: translate3d(0, -1px, 0) scale(1.022, .982); }
    100% { transform: translate3d(0, 0, 0) scale(1); }
  }
  /* Jolly countdown pill, warm gold glass. */
  .jolly {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin: 0;
    padding: 12px 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 236, 190, .9);
    background: linear-gradient(160deg, rgba(255, 248, 222, .92), rgba(255, 219, 148, .62));
    box-shadow: inset 0 1px 0 #fff, 0 10px 22px -12px rgba(120, 70, 10, .5);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    backdrop-filter: blur(16px) saturate(160%);
    font: 600 14px/1 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    color: #6d3d05;
  }
  .jolly .spark {
    font: 700 13px/1 Arial, sans-serif;
    color: #eeae1e;
    text-shadow: 0 0 10px rgba(255, 204, 74, .95);
    animation: starPulse 3.2s ease-in-out infinite;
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
    background: linear-gradient(160deg, #f5798b, #ad2038);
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
  .head h2 .star-mark {
    margin-right: 6px;
    color: #ffd47a;
    text-shadow: 0 0 10px rgba(255, 200, 80, .85);
  }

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
    background: radial-gradient(360px circle at var(--mx, 30%) var(--my, 0%), rgba(255, 243, 208, .58), rgba(255, 243, 208, 0) 62%);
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
  /* Holiday posts get a small evergreen tint. */
  .tag-holiday {
    color: #0b4735;
    background: linear-gradient(160deg, rgba(224, 250, 231, .92), rgba(150, 226, 184, .62));
    border-color: rgba(255, 255, 255, .9);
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
  /* Candy cane stripe above the footer. */
  .cane {
    flex: 1 0 100%;
    height: 6px;
    margin-bottom: 4px;
    border-radius: 999px;
    background: repeating-linear-gradient(115deg, #e2425a 0 13px, #fff 13px 26px);
    opacity: .85;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .8), 0 6px 14px -8px rgba(60, 6, 18, .7);
  }

  /* Countdown page: four glass panels with big numbers. */
  .timer {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin: 26px 0 0;
    padding: 0;
    list-style: none;
  }
  .timer li {
    padding: 18px 8px 16px;
    text-align: center;
    border-radius: 22px;
    border: 1px solid rgba(255, 255, 255, .62);
    background: linear-gradient(160deg, rgba(255, 255, 255, .62), rgba(255, 255, 255, .26));
    -webkit-backdrop-filter: blur(22px) saturate(150%);
    backdrop-filter: blur(22px) saturate(150%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .92), 0 16px 34px -20px rgba(6, 50, 84, .6);
  }
  .timer b {
    display: block;
    font: 700 clamp(30px, 7vw, 54px)/1 -apple-system, BlinkMacSystemFont, "SF Pro Display", Arial, sans-serif;
    font-variant-numeric: tabular-nums;
    letter-spacing: -.03em;
    color: #fff;
    text-shadow: 0 2px 6px rgba(4, 48, 78, .5), 0 10px 26px rgba(4, 48, 78, .35);
  }
  .timer span {
    display: block;
    margin-top: 9px;
    font: 600 10px/1 -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, .92);
  }
  #cd-when { margin-top: 18px; }
  @media (max-width: 560px) {
    .timer { gap: 8px; }
    .timer li { padding: 14px 4px 12px; border-radius: 18px; }
    .timer b { font-size: clamp(24px, 9vw, 34px); }
  }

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
    .blob, .snow, .star-dot, .flake, .bulb, .jolly .spark { animation: none; }
    .snow { opacity: .7; }
    .card > * { animation: none; }
    .btn, .card, nav a { transition: none; }
    .btn:hover, .btn:active, .btn.pop, nav a:hover, nav a:active { transform: none; animation: none; }
    .btn::before, .btn::after { animation: none; opacity: 0; }
  }
`;

// One shell for every page: head, tab icon, sky, snow and the glass style.
const shell = (title, description, active, body, script) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#57b3e8">
<meta name="color-scheme" content="light">
<link rel="icon" type="image/webp" href="/favicon.webp">
<link rel="shortcut icon" href="/favicon.webp">
<link rel="apple-touch-icon" href="/favicon.webp">
<style>${styles}</style>
</head>
<body>
  <div class="bg" aria-hidden="true">
    <span class="blob b1"></span>
    <span class="blob b2"></span>
    <span class="blob b3"></span>
    <span class="snow s1"></span>
    <span class="snow s2"></span>
    <div class="sparkles">${sparkles}</div>
    <div class="flakes">
      <span class="flake fl1">${FLAKE}</span>
      <span class="flake fl2">${FLAKE}</span>
      <span class="flake fl3">${FLAKE}</span>
      <span class="flake fl4">${FLAKE}</span>
      <span class="flake fl5">${FLAKE}</span>
      <span class="flake fl6">${FLAKE}</span>
    </div>
  </div>
  <header class="bar glass">
    <a class="brand" href="/">You VS Drino</a>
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
    <div class="cane" aria-hidden="true"></div>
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
        <a class="btn" href="/countdown">Recode countdown</a>
        <a class="btn" href="${escapeHtml(DISCORD_URL)}">Discord</a>
        <p class="jolly"><span class="spark">&#9733;</span><span id="xmas-days">Christmas 2026</span></p>
      </div>
    </div>

    <div class="garland" aria-hidden="true">${garland}</div>

    <div class="notice glass">
      <span class="bang">!</span>
      <p><strong>Heads up:</strong> game data resets when the Recode Update goes live on December 22, at 18:00 Bahia time. Drinz, skins and progress start again at zero. <a href="/countdown">See the countdown</a>.</p>
    </div>

    <section id="news">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>Latest news</h2>
        <span class="count">${posts.length} posts</span>
      </div>
      <div class="grid">
${posts.map(renderPost).join("\n")}
      </div>
    </section>

    <section id="about">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>About the game</h2>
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
        <a class="btn" href="/">Back to news</a>
        <a class="btn" href="${escapeHtml(DISCORD_URL)}">Discord</a>
      </div>
    </div>

    <div class="garland" aria-hidden="true">${garland}</div>

    <div class="notice glass">
      <span class="bang">!</span>
      <p><strong>Fresh start:</strong> Drinz, skins and progress reset to zero when the update goes live. Nothing carries over.</p>
    </div>

    <section id="details">
      <div class="head">
        <h2><span class="star-mark">&#9733;</span>What to expect</h2>
      </div>
      <div class="two">
        <article class="card glass" data-glow>
          <h3>New code, new UI</h3>
          <p>The Recode Update replaces the old code and the old UI. Menus, rounds and the shop get a full rebuild.</p>
          <p>The Christmas '26 event starts with it: winter map, festive skins and limited rewards for the holiday.</p>
        </article>
        <article class="card glass" data-glow>
          <h3>Launch time</h3>
          <dl class="facts">
            <div><dt>Date</dt><dd>December 22, 2026</dd></div>
            <div><dt>Bahia (UTC-3)</dt><dd>18:00</dd></div>
            <div><dt>Your time</dt><dd id="cd-local">--</dd></div>
            <div><dt>Update</dt><dd>Recode + Christmas '26</dd></div>
          </dl>
        </article>
      </div>
    </section>
  </main>
`;

// Small page scripts, shared by both pages.
const uiScript = `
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

  // iOS 26 style press: the light follows the finger, and the button wobbles on release.
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm) {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (event) {
        var box = btn.getBoundingClientRect();
        btn.style.setProperty("--px", event.clientX - box.left + "px");
        btn.style.setProperty("--py", event.clientY - box.top + "px");
      });
      var timer;
      btn.addEventListener("click", function () {
        btn.classList.remove("pop");
        void btn.offsetWidth;
        btn.classList.add("pop");
        // Clean up even when the page is in a background tab and does not animate.
        clearTimeout(timer);
        timer = setTimeout(function () { btn.classList.remove("pop"); }, 800);
      });
      btn.addEventListener("animationend", function (event) {
        if (event.animationName === "jelly") btn.classList.remove("pop");
      });
    });
  }

  // Soft light follows the pointer on each news card.
  document.querySelectorAll("[data-glow]").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      var box = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((event.clientX - box.left) / box.width) * 100 + "%");
      card.style.setProperty("--my", ((event.clientY - box.top) / box.height) * 100 + "%");
    });
  });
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
