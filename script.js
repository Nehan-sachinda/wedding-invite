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
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
};

// Apply Config to Page
document.getElementById("cover-groom").textContent = CONFIG.groomName;
document.getElementById("cover-bride").textContent = CONFIG.brideName;
document.getElementById("cover-date-text").textContent = CONFIG.displayDateShort;
document.getElementById("main-names").textContent = `${CONFIG.groomName} & ${CONFIG.brideName}`;
document.getElementById("detail-date").textContent = CONFIG.displayDateFull;
document.getElementById("detail-poruwa").textContent = CONFIG.poruwaTime;
document.getElementById("detail-reception").textContent = CONFIG.receptionTime;
document.getElementById("detail-venue").textContent = CONFIG.venueName;
document.getElementById("couple-img").src = CONFIG.couplePhotoUrl;
document.getElementById("map-link-btn").href = CONFIG.googleMapsLink;
document.getElementById("map-iframe").src = CONFIG.googleMapsEmbed;

const music = document.getElementById("bg-music");
music.src = CONFIG.musicUrl;

// 1. Personal Guest Name from URL (?guest=Kamal)
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get("guest");
if (guestParam && guestParam.trim() !== "") {
  const cleanName = guestParam.trim();
  document.getElementById("guest-name-display").textContent = cleanName;
  document.getElementById("rsvp-name").value = cleanName;
  document.getElementById("wish-name").value = cleanName;
}

// 2. Cover Open + Music Play
let isPlaying = false;
const musicBtn = document.getElementById("music-toggle");

document.getElementById("open-invite-btn").addEventListener("click", () => {
  document.getElementById("cover-screen").classList.add("opened");
  music.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = "🔊";
  }).catch(() => {
    isPlaying = false;
    musicBtn.textContent = "🔇";
  });
});

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    musicBtn.textContent = "🔇";
  } else {
    music.play();
    musicBtn.textContent = "🔊";
  }
  isPlaying = !isPlaying;
});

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

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}, 1000);

// 4. Google Calendar Save Link
const calTitle = encodeURIComponent(`${CONFIG.groomName} & ${CONFIG.brideName} Wedding`);
const calLoc = encodeURIComponent(CONFIG.venueName);
const calDetails = encodeURIComponent(`Poruwa: ${CONFIG.poruwaTime} | Reception: ${CONFIG.receptionTime}`);
document.getElementById("calendar-btn").href =
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&location=${calLoc}&details=${calDetails}`;

// 5. RSVP to WhatsApp
// 5. RSVP to WhatsApp
document.getElementById("rsvp-form").addEventListener("submit", (e) => {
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


// 6. Guestbook Wishes (With Auto Wish Ideas)
const wishIdeas = [
  "Wishing you both a lifetime of love, laughter, and endless happiness together!",
  "Congratulations on your wedding day! May your journey together be filled with joy.",
  "So happy to celebrate this special day with you both. Best wishes forever!"
];

document.getElementById("idea-btn").addEventListener("click", () => {
  const randomWish = wishIdeas[Math.floor(Math.random() * wishIdeas.length)];
  document.getElementById("wish-text").value = randomWish;
});

const storageKey = `wishes_${CONFIG.groomName}_${CONFIG.brideName}`;
const defaultWishes = [
  { name: "Dilani & Ruwan", date: "Today", text: "Wishing you both a lifetime of love and laughter!" }
];

function renderWishes() {
  const saved = JSON.parse(localStorage.getItem(storageKey)) || defaultWishes;
  const container = document.getElementById("wish-list");
  container.innerHTML = "";
  saved.forEach(w => {
    const div = document.createElement("div");
    div.className = "wish-item";
    div.innerHTML = `<div class="wish-header">${w.name}<span>${w.date}</span></div><p>${w.text}</p>`;
    container.appendChild(div);
  });
}

document.getElementById("wish-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("wish-name").value.trim();
  const text = document.getElementById("wish-text").value.trim();
  if (!name || !text) return;

  const saved = JSON.parse(localStorage.getItem(storageKey)) || defaultWishes;
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  saved.unshift({ name, date: today, text });
  localStorage.setItem(storageKey, JSON.stringify(saved));

  document.getElementById("wish-text").value = "";
  renderWishes();
});

renderWishes();
