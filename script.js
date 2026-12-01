
// ==========================================
// CLIENT CONFIGURATION (Edit per client)
// ==========================================
const CONFIG = {
  groomName: "Lahiru",
  brideName: "Nipuni",
  weddingDateISO: "2026-12-12T10:15:00",
  displayDateShort: "12 . 12 . 2026",
  displayDateFull: "Saturday, 12th December 2026",
  poruwaTime: "10:15 AM",
  receptionTime: "12:30 PM – 4:30 PM",
  venueName: "The Rose Pavilion, Bentota",
  whatsappNumber: "94762309298",
  googleMapsLink: "https://maps.google.com/?q=Bentota+Sri+Lanka",
  googleMapsEmbed: "https://maps.google.com/maps?q=Bentota%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed",
  couplePhotoUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
  coverIllustrationUrl: "", // Kandyan couple/perahera image URL or path (leave empty for built-in SVG)
  showSampleBadge: true,
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setAttr(id, attr, value) {
  const el = document.getElementById(id);
  if (el) el[attr] = value;
}

// Apply Config to Page
setText("cover-groom", CONFIG.groomName);
setText("cover-bride", CONFIG.brideName);
setText("cover-date-text", CONFIG.displayDateFull || CONFIG.displayDateShort);
setText("main-names", `${CONFIG.groomName} & ${CONFIG.brideName}`);
setText("detail-date", CONFIG.displayDateFull);
setText("detail-poruwa", CONFIG.poruwaTime);
setText("detail-reception", CONFIG.receptionTime);
setText("detail-venue", CONFIG.venueName);
setAttr("couple-img", "src", CONFIG.couplePhotoUrl);
setAttr("map-link-btn", "href", CONFIG.googleMapsLink);
setAttr("map-iframe", "src", CONFIG.googleMapsEmbed);

// Show custom illustration image if provided, otherwise keep clean SVG artwork
const coverArtImg = document.getElementById("cover-illustration-img");
const coverArtFallback = document.getElementById("cover-art-fallback");
if (coverArtImg) {
  if (CONFIG.coverIllustrationUrl && CONFIG.coverIllustrationUrl.trim() !== "") {
    coverArtImg.src = CONFIG.coverIllustrationUrl.trim();
    coverArtImg.style.display = "block";
    if (coverArtFallback) coverArtFallback.style.display = "none";
  } else {
    coverArtImg.removeAttribute("src");
    coverArtImg.style.display = "none";
    if (coverArtFallback) coverArtFallback.style.display = "block";
  }
}

// Toggle SAMPLE badge visibility
const sampleBadge = document.getElementById("sample-badge");
if (sampleBadge && CONFIG.showSampleBadge === false) {
  sampleBadge.style.display = "none";
}

const music = document.getElementById("bg-music");
if (music && CONFIG.musicUrl) {
  music.src = CONFIG.musicUrl;
}

// 1. Personal Guest Name from URL (?guest=Kamal)
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get("guest");
if (guestParam && guestParam.trim() !== "") {
  const cleanName = guestParam.trim();
  setText("guest-name-display", cleanName);
  const rsvpNameEl = document.getElementById("rsvp-name");
  const wishNameEl = document.getElementById("wish-name");
  if (rsvpNameEl) rsvpNameEl.value = cleanName;
  if (wishNameEl) wishNameEl.value = cleanName;
}

// 2. Luxury Door Open + Music Play
let isPlaying = false;
const musicBtn = document.getElementById("music-toggle");
const openBtn = document.getElementById("open-invite-btn");
const skipBtn = document.getElementById("skip-cover-btn");
const coverScreen = document.getElementById("cover-screen");

function triggerCoverOpen() {
  if (coverScreen) {
    coverScreen.classList.add("opened");
    coverScreen.classList.add("door-opening");
    setTimeout(() => {
      coverScreen.classList.add("done");
    }, 1250);
  }

  if (music) {
    music.play().then(() => {
      isPlaying = true;
      if (musicBtn) musicBtn.textContent = "🔊";
    }).catch(() => {
      isPlaying = false;
      if (musicBtn) musicBtn.textContent = "🔇";
    });
  }
}

if (openBtn) {
  openBtn.addEventListener("click", triggerCoverOpen);
}

if (skipBtn) {
  skipBtn.addEventListener("click", triggerCoverOpen);
}

if (musicBtn) {
  musicBtn.addEventListener("click", () => {
    if (!music) return;
    if (isPlaying) {
      music.pause();
      musicBtn.textContent = "🔇";
    } else {
      music.play().catch(() => {});
      musicBtn.textContent = "🔊";
    }
    isPlaying = !isPlaying;
  });
}

// 3. Live Countdown Timer
const targetTime = new Date(CONFIG.weddingDateISO).getTime();
setInterval(() => {
  const now = new Date().getTime();
  const diff = targetTime - now;
  if (diff <= 0) return;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  setText("days", String(d).padStart(2, "0"));
  setText("hours", String(h).padStart(2, "0"));
  setText("minutes", String(m).padStart(2, "0"));
  setText("seconds", String(s).padStart(2, "0"));
}, 1000);

// 4. Google Calendar Save Link
const calTitle = encodeURIComponent(`${CONFIG.groomName} & ${CONFIG.brideName} Wedding`);
const calLoc = encodeURIComponent(CONFIG.venueName);
const calDetails = encodeURIComponent(`Poruwa: ${CONFIG.poruwaTime} | Reception: ${CONFIG.receptionTime}`);
setAttr(
  "calendar-btn",
  "href",
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&location=${calLoc}&details=${calDetails}`
);

// 5. RSVP to WhatsApp
const rsvpForm = document.getElementById("rsvp-form");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("rsvp-name");
    const statusSelect = document.getElementById("rsvp-status");
    const guestsSelect = document.getElementById("rsvp-guests");

    const name = nameInput ? nameInput.value.trim() : "";
    const status = statusSelect ? statusSelect.value : "";
    const guests = guestsSelect ? guestsSelect.value : "";

    const cleanPhone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");

    const message =
      "Wedding RSVP (" + CONFIG.groomName + " and " + CONFIG.brideName + ") - " +
      "Name: " + (name || "-") + " - " +
      "Status: " + (status || "-") + " - " +
      "Guests: " + (guests || "-");

    const url = "https://wa.me/" + cleanPhone + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// 6. Guestbook Wishes (With Auto Wish Ideas)
const wishIdeas = [
  "Wishing you both a lifetime of love, laughter, and endless happiness together!",
  "Congratulations on your wedding day! May your journey together be filled with joy.",
  "So happy to celebrate this special day with you both. Best wishes forever!"
];

const ideaBtn = document.getElementById("idea-btn");
if (ideaBtn) {
  ideaBtn.addEventListener("click", () => {
    const randomWish = wishIdeas[Math.floor(Math.random() * wishIdeas.length)];
    const wishTextEl = document.getElementById("wish-text");
    if (wishTextEl) wishTextEl.value = randomWish;
  });
}

const storageKey = `wishes_${CONFIG.groomName}_${CONFIG.brideName}`;
const defaultWishes = [
  { name: "Dilani & Ruwan", date: "Today", text: "Wishing you both a lifetime of love and laughter!" }
];

function renderWishes() {
  const saved = JSON.parse(localStorage.getItem(storageKey)) || defaultWishes;
  const container = document.getElementById("wish-list") || document.getElementById("wishes-list");
  if (!container) return;

  container.innerHTML = "";
  saved.forEach((w) => {
    const div = document.createElement("div");
    div.className = "wish-item";
    div.innerHTML = `<div class="wish-header">${w.name}<span>${w.date}</span></div><p>${w.text}</p>`;
    container.appendChild(div);
  });
}

const wishForm = document.getElementById("wish-form");
if (wishForm) {
  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("wish-name");
    const textEl = document.getElementById("wish-text");
    const name = nameEl ? nameEl.value.trim() : "";
    const text = textEl ? textEl.value.trim() : "";
    if (!name || !text) return;

    const saved = JSON.parse(localStorage.getItem(storageKey)) || defaultWishes;
    const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    saved.unshift({ name, date: today, text });
    localStorage.setItem(storageKey, JSON.stringify(saved));

    if (textEl) textEl.value = "";
    renderWishes();
    coverIllustrationUrl: "perahera-couple.png",
  });
}

renderWishes();
