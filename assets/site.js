/* ------------------------------------------------------------------
   EDIT THIS PART. Everything the site shows that changes over time
   lives here: contact info, public dates, reviews, videos.
------------------------------------------------------------------- */
const SITE = {
  phone: "309-922-8098",
  // Where inquiries go. Leave formEndpoint empty to have the form open
  // an email to bookingEmail instead. To get form submissions without
  // an email app, create a free form at formspree.io or web3forms.com
  // and paste its endpoint URL here.
  bookingEmail: "jim@jimcarlsonpiano.com",
  formEndpoint: "https://formspree.io/f/xnpngylq", // shared with jimandrobacoustic.com
  googleProfile: "https://share.google/JGWwrnIUwVi0XO6yC", // Google Business Profile (reviews)
};

// Public shows. Past dates hide themselves automatically.
const SHOWS = [
  { date: "2026-12-19", place: "Cousins Bar and Grill", town: "Plain, WI", act: "Jim & Rob Acoustic Duo" },
  { date: "2026-12-27", place: "Ooga Brewing", town: "Beaver Dam, WI", act: "Jim & Rob Acoustic Duo" },
  { date: "2027-02-12", place: "Salute To Everyone", town: "Manitowoc, WI", act: "Jim & Rob Acoustic Duo" },
  { date: "2027-02-13", place: "Spirits on State St", town: "Fox Lake, WI", act: "Jim & Rob Acoustic Duo" },
  { date: "2027-04-16", place: "Riley Tavern", town: "Verona, WI", act: "Jim & Rob Acoustic Duo" },
];

// Reviews: paste real ones only, with the person's name and the event.
// The reviews section stays hidden until this list has at least one entry.
// { text: "…", name: "Sue K.", event: "60th birthday, Brookfield" }
const REVIEWS = [
  { text: "Hey Jim, I just wanted to let you know that I received so many comments and compliments about the piano player! Thank you so much for helping to make the party special. I appreciate you.", name: "KA", event: "private party" },
];

// Videos (YouTube ids). "use" tells a buyer which clip to watch.
// "home: true" puts a clip on the home page.
const VIDEOS = [
  { id: "UvkIaGHLtG4", title: "Defying Gravity", use: "Broadway: Milwaukee talent show" },
  { id: "S00ulzAmp1c", start: 14, title: "Fiddler on the Roof", use: "Broadway: Milwaukee talent show" },
  { id: "yQImtoVXRzk", title: "La Bamba, with Rob", use: "Sing-along with the Jim & Rob Acoustic Duo", home: true },
  { id: "B9FJTugVp68", title: "Rondo Capriccioso (Mendelssohn)", use: "Classical: Judson University" },
  { id: "8m-bhOb8AnI", title: "Poor Unfortunate Souls", use: "Disney: Summerfest grounds, Milwaukee, 2019" },
  { id: "-HUoTdRpKjA", start: 74, title: "Saturday Night's Alright", use: "Rock 'n' roll piano", home: true },
];

/* ------------------------------------------------------------------
   Site code below. No need to edit.
------------------------------------------------------------------- */
{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $$ = s => document.querySelectorAll(s);
  const today = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); })();
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

  // phone numbers anywhere on the page
  for (const el of $$("[data-email]")) {
    el.textContent = SITE.bookingEmail;
    if (el.tagName === "A") el.href = "mailto:" + SITE.bookingEmail;
  }
  for (const el of $$("[data-phone]")) {
    el.textContent = SITE.phone;
    if (el.tagName === "A") el.href = "tel:+1" + SITE.phone.replace(/\D/g, "");
  }

  // upcoming shows
  for (const el of $$("[data-shows]")) {
    const max = Number(el.dataset.shows) || 99;
    const up = SHOWS.filter(s => parse(s.date) >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, max);
    if (!up.length) {
      el.outerHTML = '<p class="muted">No public dates on the calendar right now. Private bookings are open, so check your date below.</p>';
      continue;
    }
    el.innerHTML = up.map(s => {
      const d = parse(s.date);
      const label = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
      return `<li><time datetime="${esc(s.date)}">${esc(label)}</time><div><b>${esc(s.place)}</b>, ${esc(s.town)}<div class="who">${esc(s.act || "Jim Carlson, solo piano")}</div></div></li>`;
    }).join("");
  }

  // reviews (hidden until there are real ones)
  for (const el of $$("[data-reviews]")) {
    const box = el.closest("[data-reviews-band]") || el;
    if (!REVIEWS.length) { box.hidden = true; continue; }
    if (SITE.googleProfile && !box.querySelector(".greview")) box.querySelector(".wrap").insertAdjacentHTML("beforeend", `<p class="greview" style="margin-top:24px"><a href="${esc(SITE.googleProfile)}" target="_blank" rel="noopener">Read more reviews or leave one on Google</a></p>`);
    el.innerHTML = REVIEWS.map(r => `<blockquote>${esc(r.text)}<cite>${esc(r.name)}${r.event ? ", " + esc(r.event) : ""}</cite></blockquote>`).join("");
  }

  // videos as click-to-play thumbnails (loads YouTube only when played)
  for (const el of $$("[data-videos]")) {
    const list = el.dataset.videos === "home" ? VIDEOS.filter(v => v.home).reverse() : VIDEOS;
    el.innerHTML = list.map((v, i) => `<div>
      <button class="vid" type="button" data-id="${esc(v.id)}" data-start="${esc(v.start || 0)}"
        style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg')"
        aria-label="Play video: ${esc(v.title)} ${i + 1}"></button>
      <div class="vcap"><b>${esc(v.title)}</b>${v.use ? `<span class="muted">${esc(v.use)}</span>` : ""}</div></div>`).join("");
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".vid");
    if (!b || b.classList.contains("on")) return;
    b.classList.add("on");
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0&start=${b.dataset.start}`;
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    f.title = b.getAttribute("aria-label");
    b.append(f);
  });

  // "Watch Jim play": scroll to the home videos and start the first one
  for (const a of $$("[data-play]")) a.addEventListener("click", e => {
    const v = document.querySelector("#see-the-show ~ [data-videos] .vid") || document.querySelector(".vid");
    if (!v) return;
    e.preventDefault();
    v.scrollIntoView({ behavior: "smooth", block: "center" });
    v.click();
  });

  // copy buttons (press bios)
  for (const b of $$("[data-copy]")) b.addEventListener("click", async () => {
    const txt = document.getElementById(b.dataset.copy)?.textContent || "";
    try { await navigator.clipboard.writeText(txt); b.textContent = "Copied"; }
    catch { b.textContent = "Select the text above and copy it"; }
  });

  // booking form
  const form = document.querySelector("form.book");
  if (form) {
    const out = document.getElementById("form-result");
    const qs = new URLSearchParams(location.search);
    if (qs.get("type")) form.elements.type.value = qs.get("type");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      const lines = [
        `Event date: ${data.date}`, `Event type: ${data.type}`, `Venue / city: ${data.venue}`,
        `Time: ${data.start || "?"} to ${data.end || "?"}`, `Guests: ${data.guests || "?"}`,
        `Budget: ${data.budget || "not given"}`, "", data.notes || "", "",
        `${data.name}  |  ${data.email}  |  ${data.phone || ""}`,
      ];
      const show = (html, err) => { out.hidden = false; out.className = "note full" + (err ? " err" : ""); out.innerHTML = html; out.scrollIntoView({ block: "nearest" }); };
      const fallback = `Call or text <a href="tel:+1${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a> with your date and I'll get right back to you.`;
      if (SITE.formEndpoint) {
        try {
          const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...data, _subject: `jimcarlsonpiano.com inquiry: ${data.type} on ${data.date}`, source: "jimcarlsonpiano.com" }) });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          show(`<b>Got it.</b> I'll reply about ${esc(data.date)} within a day. For anything urgent, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}`);
        } catch {
          show(`<b>The form didn't go through.</b> ${fallback}`, true);
        }
      } else if (SITE.bookingEmail) {
        location.href = `mailto:${SITE.bookingEmail}?subject=${encodeURIComponent(`Booking inquiry: ${data.type} on ${data.date}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
        show(`Your email app should open with the details filled in. Press send there. If nothing opened, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}`);
      } else {
        show(`<b>Online booking isn't switched on yet.</b> ${fallback}`, true);
      }
    });
  }
}
