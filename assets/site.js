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
  // Tip jar on the Songs page. Leave one empty to hide that button row.
  venmo: "Jim-Carlson-12",   // solo gigs (personal profile)
  venmoDuo: "jcarlson0818", // Jim & Rob shows (business profile, shows as "Dr. Jim and the Junkyard Dawg")
  paypal: "tipthepianoman",
};

// Public shows. Past dates hide themselves automatically.
const SHOWS = [
  // start/end are 24-hour local times; address shows in the calendar event
  // tz: only for shows outside Central time, e.g. "America/New_York"
  // free: true only if the venue confirms no cover charge (tells Google admission is $0)
  // price: lowest ticket price in dollars (for Google); note/noteEs: short line shown on the page
  // noTips: true hides the tip jar after a song request for that show
  // listed: date the show went public (Google reads it as when admission/tickets became available)
  // onSale: ticket on-sale date, if different from listed (ticketed shows)
  // venueUrl: the venue's own website; without it, Google is told the act's own site organizes the listing
  { date: "2026-12-19", start: "19:00", end: "22:00", place: "Cousins Bar and Grill", town: "Plain, WI", address: "1090 Main St, Plain, WI", act: "Jim & Rob Acoustic Duo" },
  { date: "2026-12-27", start: "14:30", end: "17:30", listed: "2026-12-17", place: "Ooga Brewing", town: "Beaver Dam, WI", address: "301 S Spring St, Beaver Dam, WI", act: "Jim & Rob Acoustic Duo", free: true },
  { date: "2027-01-23", start: "20:00", end: "22:00" /* estimate */, tz: "America/New_York", listed: "2026-12-21", place: "Terre Haute Casino Resort (Sycamore Event Center)", town: "Terre Haute, IN", address: "4500 E Margaret Dr, Terre Haute, IN", act: "Elvis tribute with Jonny Lyons", tickets: "https://www.ticketmaster.com/elvis-tribute-show-ages-21-over-terre-haute-indiana-01-23-2027/event/05006557DD50B5B3", price: 20, noTips: true, note: "21+, doors 6:30 PM", noteEs: "Mayores de 21 años, puertas 6:30 p. m." },
  { date: "2027-02-06", start: "15:00", end: "18:00", listed: "2026-12-17", place: "The Dam Tavern", town: "Beaver Dam, WI", address: "436 Madison St, Beaver Dam, WI", act: "Jim & Rob Acoustic Duo", free: true },
  { date: "2027-02-12", start: "20:00", end: "23:00", listed: "2026-12-16", place: "Salute To Everyone", town: "Manitowoc, WI", address: "1107 S 10th St, Manitowoc, WI", act: "Jim & Rob Acoustic Duo", free: true },
  { date: "2027-02-13", start: "20:00", end: "23:00", listed: "2026-12-17", place: "Spirits on State St", town: "Fox Lake, WI", address: "302 W State St, Fox Lake, WI", act: "Jim & Rob Acoustic Duo", free: true },
  { date: "2027-02-27", start: "18:00", end: "21:00" /* estimate */, listed: "2026-12-24", place: "Our Bar", town: "Waupun, WI", address: "433 E Main St, Waupun, WI", act: "Jim & Rob Acoustic Duo", free: true },
  { date: "2027-04-16", start: "19:00", end: "22:00", listed: "2026-12-17", place: "Riley Tavern", town: "Verona, WI", address: "8205 Klevenville-Riley Rd, Verona, WI", act: "Jim & Rob Acoustic Duo", free: true },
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

// Spanish labels for the video list (pages under /es/)
const VIDEO_USE_ES = {
  "Broadway: Milwaukee talent show": "Broadway: concurso de talentos de Milwaukee",
  "Sing-along with the Jim & Rob Acoustic Duo": "Para cantar con el Jim & Rob Acoustic Duo",
  "Classical: Judson University": "Clásica: Judson University",
  "Disney: Summerfest grounds, Milwaukee, 2019": "Disney: recinto de Summerfest, Milwaukee, 2019",
  "Rock 'n' roll piano": "Piano de rock 'n' roll",
};

/* ------------------------------------------------------------------
   Site code below. No need to edit.
------------------------------------------------------------------- */
{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $$ = s => document.querySelectorAll(s);
  const ES = document.documentElement.lang === "es";
  const LOC = ES ? "es-US" : "en-US";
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
      el.outerHTML = `<p class="muted">${ES ? "No hay fechas abiertas al público por ahora. Las contrataciones privadas siguen abiertas: consulta tu fecha más abajo." : "No public dates on the calendar right now. Private bookings are open, so check your date below."}</p>`;
      continue;
    }
    const off = s => { const z = new Intl.DateTimeFormat("en-US", { timeZone: s.tz || "America/Chicago", timeZoneName: "longOffset" }).formatToParts(new Date(`${s.date}T12:00:00Z`)).find(p => p.type === "timeZoneName").value.replace("GMT", ""); return z || "+00:00"; };
    if (el.hasAttribute("data-ld")) {
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify(up.map(s => ({
        "@context": "https://schema.org", "@type": "MusicEvent",
        name: `${s.act || "Jim Carlson"} at ${s.place}`,
        startDate: s.start ? `${s.date}T${s.start}:00${off(s)}` : s.date,
        ...(s.end ? { endDate: `${s.date}T${s.end}:00${off(s)}` } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: s.place, address: s.address || s.town },
        performer: { "@type": "MusicGroup", name: s.act || "Jim Carlson" },
        organizer: s.venueUrl
          ? { "@type": "Organization", name: s.place, url: s.venueUrl }
          : /Rob/.test(s.act)
            ? { "@type": "MusicGroup", name: "Jim & Rob Acoustic Duo", url: "https://jimandrobacoustic.com/" }
            : { "@type": "Person", name: "Jim Carlson", url: "https://jimcarlsonpiano.com/" },
        description: `${s.act || "Jim Carlson, solo piano"}, live at ${s.place} in ${s.town}.`,
        image: [`https://jimcarlsonpiano.com/img/${/Rob/.test(s.act) ? "duo-portrait" : /Elvis/.test(s.act) ? "elvis-show" : "stage-grand"}.jpg`],
        ...(s.tickets || s.free ? { offers: { "@type": "Offer", url: s.tickets || "https://jimcarlsonpiano.com/shows", ...(s.free || s.price ? { price: s.free ? 0 : s.price, priceCurrency: "USD" } : {}), availability: "https://schema.org/InStock", ...(s.onSale || s.listed ? { validFrom: `${s.onSale || s.listed}T00:00:00${off(s)}` } : {}) } } : {}),
        url: "https://jimcarlsonpiano.com/shows",
      })));
      document.head.append(ld);
    }
    el.innerHTML = up.map(s => {
      const d = parse(s.date);
      const label = d.toLocaleDateString(LOC, { weekday: "short", month: "short", day: "numeric" });
      const t = s.start ? new Date(`2000-01-01T${s.start}`).toLocaleTimeString(LOC, { hour: "numeric", minute: "2-digit" }) + (s.tz === "America/New_York" ? " ET" : "") : "";
      return `<li><time datetime="${esc(s.date)}">${esc(label)}</time><div><b>${esc(s.place)}</b>, ${esc(s.town)}<div class="who">${esc(s.act || (ES ? "Jim Carlson, piano solista" : "Jim Carlson, solo piano"))}${t ? ", " + esc(t) : ""}${s.note ? "<br>" + esc(ES ? s.noteEs || s.note : s.note) : ""}</div>${s.start ? `<a href="#" class="addcal" data-i="${SHOWS.indexOf(s)}">${ES ? "Agregar a mi calendario" : "Add to my calendar"}</a>` : ""}${s.tickets ? ` <a href="${esc(s.tickets)}" target="_blank" rel="noopener">${ES ? "Entradas" : "Tickets"}</a>` : ""}</div></li>`;
    }).join("");
  }

  // "Add to my calendar": builds a .ics file for the show
  document.addEventListener("click", e => {
    const a = e.target.closest(".addcal");
    if (!a) return;
    e.preventDefault();
    const s = SHOWS[a.dataset.i];
    const dt = (d, t) => d.replace(/-/g, "") + "T" + t.replace(":", "") + "00";
    const tx = v => String(v).replace(/[,;\\]/g, m => "\\" + m);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Jim Carlson Piano//Shows//EN", "BEGIN:VEVENT",
      `UID:${s.date}-${s.place.replace(/\W/g, "")}@jimcarlsonpiano.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;TZID=${s.tz || "America/Chicago"}:${dt(s.date, s.start)}`, `DTEND;TZID=${s.tz || "America/Chicago"}:${dt(s.date, s.end || s.start)}`,
      `SUMMARY:${tx((s.act || "Jim Carlson") + " at " + s.place)}`, `LOCATION:${tx(s.address || s.place + ", " + s.town)}`,
      "URL:https://jimcarlsonpiano.com/", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const dl = document.createElement("a");
    dl.href = url; dl.download = `${s.place.replace(/\W+/g, "-")}-${s.date}.ics`;
    document.body.append(dl); dl.click(); dl.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });

  // reviews (hidden until there are real ones)
  for (const el of $$("[data-reviews]")) {
    const box = el.closest("[data-reviews-band]") || el;
    if (!REVIEWS.length) { box.hidden = true; continue; }
    if (SITE.googleProfile && !box.querySelector(".greview")) box.querySelector(".wrap").insertAdjacentHTML("beforeend", `<p class="greview" style="margin-top:24px"><a href="${esc(SITE.googleProfile)}" target="_blank" rel="noopener">${ES ? "Lee más reseñas o deja la tuya en Google" : "Read more reviews or leave one on Google"}</a></p>`);
    el.innerHTML = REVIEWS.map(r => `<blockquote>${esc(r.text)}<cite>${esc(r.name)}${r.event ? ", " + esc(r.event) : ""}</cite></blockquote>`).join("");
  }

  // videos as click-to-play thumbnails (loads YouTube only when played)
  for (const el of $$("[data-videos]")) {
    const list = el.dataset.videos === "home" ? VIDEOS.filter(v => v.home).reverse() : VIDEOS;
    el.innerHTML = list.map((v, i) => `<div>
      <button class="vid" type="button" data-id="${esc(v.id)}" data-start="${esc(v.start || 0)}"
        style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg')"
        aria-label="${ES ? "Reproducir video" : "Play video"}: ${esc(v.title)} ${i + 1}"></button>
      <div class="vcap"><b>${esc(v.title)}</b>${v.use ? `<span class="muted">${esc(ES ? (VIDEO_USE_ES[v.use] || v.use) : v.use)}</span>` : ""}</div></div>`).join("");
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
    try { await navigator.clipboard.writeText(txt); b.textContent = ES ? "Copiado" : "Copied"; }
    catch { b.textContent = ES ? "Selecciona el texto de arriba y cópialo" : "Select the text above and copy it"; }
  });

  // tip jar: links that open Venmo or PayPal with the amount filled in
  const tipJar = (song, duo) => {
    const memo = encodeURIComponent(song ? `Tip for Jim${duo ? " & Rob" : ""}: ${song}`.slice(0, 120) : "Tip for Jim");
    const row = (name, url) => `<div class="tiprow"><b>${name}</b>${[5, 10, 20, 0].map(n => `<a href="${esc(url(n))}" target="_blank" rel="noopener" aria-label="${ES ? "Propina por" : "Tip with"} ${name}${n ? ` $${n}` : ES ? ", otra cantidad" : ", other amount"}">${n ? "$" + n : ES ? "Otra" : "Other"}</a>`).join("")}</div>`;
    const vm = (duo && SITE.venmoDuo) || SITE.venmo;
    return (vm ? row("Venmo", n => `https://venmo.com/${vm}?txn=pay${n ? `&amount=${n}` : ""}&note=${memo}`) : "")
      + (SITE.paypal ? row("PayPal", n => `https://www.paypal.com/paypalme/${SITE.paypal}${n ? `/${n}` : ""}`) : "");
  };
  for (const el of $$("[data-tips]")) {
    if (!SITE.venmo && !SITE.paypal) { el.hidden = true; continue; }
    el.querySelector("[data-tiprows]").innerHTML = tipJar();
  }

  // song requests (songs page)
  const req = document.querySelector("form.request");
  if (req) {
    const sel = req.elements.show;
    const up = SHOWS.filter(s => parse(s.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
    sel.insertAdjacentHTML("beforeend", up.map(s => `<option>${esc(parse(s.date).toLocaleDateString(LOC, { weekday: "short", month: "short", day: "numeric" }))}: ${esc(s.place)}, ${esc(s.town)}</option>`).join(""));
    for (const li of $$(".songs li")) {
      li.tabIndex = 0; li.title = ES ? "Pedir esta canción" : "Request this song";
      const pick = () => { req.elements.song.value = li.querySelector("b").textContent + " (" + (li.querySelector("span")?.textContent || "") + ")"; req.scrollIntoView({ behavior: "smooth", block: "center" }); req.elements.show.focus({ preventScroll: true }); };
      li.addEventListener("click", pick);
      li.addEventListener("keydown", e => { if (e.key === "Enter") pick(); });
    }
    const out = document.getElementById("req-result");
    req.addEventListener("submit", async e => {
      e.preventDefault();
      if (!req.reportValidity()) return;
      const d = Object.fromEntries(new FormData(req));
      out.hidden = false;
      try {
        const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...d, _subject: `Song request: ${d.song} (${d.show})`, source: "jimcarlsonpiano.com song request" }) });
        if (!r.ok) throw new Error(r.status);
        out.className = "note"; out.innerHTML = ES ? `<b>Pedido enviado.</b> Intentaré incluir ${esc(d.song)}.` : `<b>Request sent.</b> I'll try to work in ${esc(d.song)}.`;
        const at = up.find(s => d.show.includes(s.place)), duo = /Rob/.test(at?.act); for (const j of $$("[data-tips]")) j.hidden = true;
        if (!at?.noTips && (SITE.venmo || SITE.paypal)) out.insertAdjacentHTML("beforeend", `<p class="tipask">${duo ? (ES ? "¿Quieres dejar propina? Se reparte entre Jim y Rob. Es opcional." : "Want to tip the band? It's split between Jim and Rob. Optional.") : ES ? "¿Quieres dejar una propina? Es opcional." : "Want to tip the piano man? It's optional."}</p>${tipJar(d.song, duo)}`);
        req.reset();
      } catch {
        out.className = "note err"; out.innerHTML = (ES ? `<b>El pedido no se pudo enviar.</b> Mándalo por mensaje al ` : `<b>The request didn't go through.</b> Text it to `) + `<a href="tel:+1${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a>` + (ES ? "." : " instead.");
      }
    });
  }

  // booking form
  const form = document.querySelector("form.book:not(.request)");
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
      const fallback = ES ? `Llama o escribe al <a href="tel:+1${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a> con tu fecha y te respondo enseguida.` : `Call or text <a href="tel:+1${SITE.phone.replace(/\D/g, "")}">${SITE.phone}</a> with your date and I'll get right back to you.`;
      if (SITE.formEndpoint) {
        try {
          const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ ...data, _subject: `jimcarlsonpiano.com inquiry: ${data.type} on ${data.date}`, source: "jimcarlsonpiano.com" }) });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          show(ES ? `<b>Recibido.</b> Te respondo sobre el ${esc(data.date)} en menos de un día. Si es urgente, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}` : `<b>Got it.</b> I'll reply about ${esc(data.date)} within a day. For anything urgent, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}`);
        } catch {
          show(ES ? `<b>El formulario no se pudo enviar.</b> ${fallback}` : `<b>The form didn't go through.</b> ${fallback}`, true);
        }
      } else if (SITE.bookingEmail) {
        location.href = `mailto:${SITE.bookingEmail}?subject=${encodeURIComponent(`Booking inquiry: ${data.type} on ${data.date}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
        show(ES ? `Tu aplicación de correo debería abrirse con los datos. Presiona enviar allí. Si no se abrió nada, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}` : `Your email app should open with the details filled in. Press send there. If nothing opened, ${fallback.charAt(0).toLowerCase() + fallback.slice(1)}`);
      } else {
        show(ES ? `<b>Las reservas en línea aún no están activas.</b> ${fallback}` : `<b>Online booking isn't switched on yet.</b> ${fallback}`, true);
      }
    });
  }
}
