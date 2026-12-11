// The "no CSS" version: hand-written HTML in browser default styles, served
// outside the app layout so Tailwind never touches it. Same data as the styled site.
import logo from "@/assets/logo.png";
import noPhoto from "@/assets/tenure082083/fallback.png";
import { getCommittee, getContent } from "@/lib/api";
import { paragraphs, telHref } from "@/lib/rich";

// CMS text is admin-written: escape it, and drop the *accent* / _italic_ markup.
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
const txt = (s) => esc(String(s ?? "").replace(/[*_]/g, "")).replace(/\n/g, "<br>");

const rows = (members) =>
  members
    .map((m) => {
      const src = typeof m.image === "string" ? m.image : (m.image || noPhoto).src;
      return `<tr><td><img src="${esc(src)}" width="64" height="64" alt="${esc(m.name)}"></td><td>${esc(m.name)}</td><td>${esc(m.role)}</td></tr>`;
    })
    .join("");

const html = (c, { current, leaders, executives }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MMC - B.Sc. CSIT Association</title>
<style>
  /* The only CSS here: centre the page like a 1999 homepage, and the ink splash. */
  body { font-family: 'Times New Roman', serif; text-align: center; margin: 0; padding: 20px; }
  #css-btn { position: absolute; top: 20px; right: 20px; }
  #ink { position: fixed; inset: 0; width: 100%; height: 100%; display: none; z-index: 10; pointer-events: none; }
</style>
</head>
<body>

<button id="css-btn" type="button">I like CSS</button>

<header>
  <img src="${logo.src}" width="110" alt="MMC - B.Sc. CSIT Association logo">
  <h1>MMC - B.Sc. CSIT Association</h1>
  <p>${txt(c("site.tagline"))}</p>
  <p>${c("home.hero.marquee").split(",").map((k) => esc(k.trim())).join(" · ")}</p>
  <hr>
</header>

<section>
  <h2>About Us</h2>
  <div style="max-width: 800px; margin: 0 auto; text-align: justify;">
    ${paragraphs(c("home.about.text")).map((p) => `<p>${txt(p)}</p>`).join("")}
  </div>
</section>

<section>
  <h2>Core Values</h2>
  <div style="display: inline-block; text-align: left; border: 1px solid #000; padding: 10px;">
    <ul>
      ${[1, 2, 3].map((i) => `<li><b>${txt(c(`home.values.${i}.title`))}</b>: ${txt(c(`home.values.${i}.text`))}</li>`).join("")}
    </ul>
  </div>
</section>

<hr>

<section>
  <h2>Executive Committee ${esc(current?.label)}</h2>
  <table border="1" cellpadding="6" align="center">
    <tr><th>Photo</th><th>Name</th><th>Designation</th></tr>
    ${rows(leaders)}
  </table>
  <p>+ ${executives.length} executive members. <a href="/organization">See the full committee and past tenures</a> · <a href="/events">Events</a> · <a href="/gallery">Gallery</a></p>
</section>

<hr>

<section>
  <h2>What We Do</h2>
  <p>Pick a button to see details:</p>
  <button type="button" onclick="reveal('audit')">IT Audit</button>
  <button type="button" onclick="reveal('csrd')">CSRD</button>
  <button type="button" onclick="reveal('clubs')">Clubs</button>
  <button type="button" onclick="reveal('secret')">Easter Egg?</button>
  <p id="message"><i>Your adventure starts with a click.</i></p>
</section>

<hr>

<section>
  <h2>Membership</h2>
  <table border="1" cellpadding="6" align="center">
    <tr><th></th><th>General</th><th>Executive</th></tr>
    <tr><td><b>Eligibility</b></td><td>${txt(c("home.membership.general.eligibility"))}</td><td>${txt(c("home.membership.executive.eligibility"))}</td></tr>
    <tr><td><b>Benefits</b></td><td>Workshops, resources, competitions, hackathons.</td><td>Leadership positions, event planning, industry networking.</td></tr>
  </table>
</section>

<section>
  <h2>Contact Us</h2>
  <form action="mailto:${esc(c("contact.inbox_email"))}" method="post" enctype="text/plain">
    <fieldset style="display: inline-block; text-align: left;">
      <legend>Contact Form</legend>
      <table>
        <tr><td align="right"><label for="name">Name:</label></td><td><input id="name" name="name" required></td></tr>
        <tr><td align="right"><label for="email">Email:</label></td><td><input id="email" name="email" type="email" required></td></tr>
        <tr><td align="right" valign="top"><label for="msg">Message:</label></td><td><textarea id="msg" name="message" rows="4" cols="30" required></textarea></td></tr>
        <tr><td colspan="2" align="center"><button type="submit">Send</button> <button type="reset">Clear</button></td></tr>
      </table>
    </fieldset>
  </form>
  <p>${esc(c("contact.address"))} · <a href="${esc(telHref(c("contact.phone")))}">${esc(c("contact.phone"))}</a> · <a href="mailto:${esc(c("contact.email"))}">${esc(c("contact.email"))}</a></p>
</section>

<footer>
  <hr>
  <p><a href="/">Full site</a> | <a href="/organization">Organization</a> | <a href="/clubs">Clubs</a> | <a href="/admission">Admission</a> | <a href="${esc(c("contact.facebook"))}">Facebook</a></p>
  <p>&copy; ${new Date().getFullYear()} MMC - B.Sc. CSIT Association. Developed at CSRD.</p>
</footer>

<svg id="ink" aria-hidden="true">
  <filter id="splat"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="70"/></filter>
  <g filter="url(#splat)" fill="#0B3D1A"></g>
</svg>

<script>
  var details = {
    audit: 'MMC IT Audit: an annual assessment of the campus IT infrastructure.',
    csrd: 'CSRD: the Center for Scientific Research and Development, run by students.',
    clubs: 'Clubs: Software, Security, AI, Art and Sports. Apply at /clubs/apply.',
    secret: 'You found it! Now press "I like CSS" in the corner.'
  };
  function reveal(k) { document.getElementById('message').innerHTML = '<i>' + details[k] + '</i>'; }

  // "I like CSS": ink splashes out from the button, then the styled site wipes it away.
  document.getElementById('css-btn').onclick = function (ev) {
    try { sessionStorage.setItem('ink', '1'); } catch (e) {}
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { location.href = '/'; return; }
    var b = this.getBoundingClientRect();
    var x = ev.clientX || b.left + b.width / 2, y = ev.clientY || b.top + b.height / 2;
    var svg = document.getElementById('ink'), g = svg.querySelector('g');
    svg.style.display = 'block';
    var max = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.4;
    var blots = [{ dx: 0, dy: 0, r: max, at: 0 }];
    for (var i = 0; i < 9; i++) {
      var a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 220;
      blots.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: 12 + Math.random() * 40, at: Math.random() * 0.25 });
    }
    blots.forEach(function (p) {
      p.el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      p.el.setAttribute('cx', x + p.dx); p.el.setAttribute('cy', y + p.dy); p.el.setAttribute('r', 0);
      g.appendChild(p.el);
    });
    var t0 = performance.now(), dur = 1000;
    requestAnimationFrame(function step(t) {
      var p = Math.min((t - t0) / dur, 1);
      blots.forEach(function (o) {
        var q = Math.max(0, Math.min((p - o.at) / (1 - o.at), 1));
        var e = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
        o.el.setAttribute('r', (o.at ? Math.min(e * 3, 1) : e) * o.r);
      });
      if (p < 1) requestAnimationFrame(step); else location.href = '/';
    });
  };
</script>
</body>
</html>`;

export async function GET() {
  const [c, committee] = await Promise.all([getContent(), getCommittee()]);
  return new Response(html(c, committee), { headers: { "content-type": "text/html; charset=utf-8" } });
}
