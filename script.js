
// ==========================================
// WALIMATUL KHITAN - SCRIPT FINAL
// ==========================================

// 1. CONFIGURATION
const CONFIG = {
  namaAnak: "Muhammad Al-Fatih",
  namaKeluarga: "Keluarga Bapak Ahmad",
  tanggalAcara: "2026-12-20T10:00:00+07:00",
  tanggalTeks: "Minggu, 20 Desember 2026",
  waktuAcara: "10.00 WIB – Selesai",
  lokasi: "Kediaman Keluarga",
  alamat: "Jl. Contoh No. 123, Bandung",
  whatsapp: "6281234567890",
  googleMaps: "https://maps.google.com/?q=Bandung",
  namaTamuDefault: "Bapak / Ibu / Saudara"
};

// 2. ELEMENTS
const cover = document.getElementById("cover");
const mainContent = document.getElementById("main-content");
const openButton = document.getElementById("open-invitation");
const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const rsvpForm = document.getElementById("rsvp-form");
const wishForm = document.getElementById("wish-form");

// 3. INVITATION DETAILS
function setInvitationDetails() {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("child-name", CONFIG.namaAnak);
  setText("closing-family", `${CONFIG.namaAnak} & ${CONFIG.namaKeluarga}`);
  setText("event-date", CONFIG.tanggalTeks);
  setText("event-time", CONFIG.waktuAcara);
  setText("event-location", CONFIG.lokasi);
  setText("event-address", CONFIG.alamat);

  const mapsButton = document.getElementById("maps-button");
  if (mapsButton) mapsButton.href = CONFIG.googleMaps;
}

// 4. GUEST NAME
function setGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");
  const guestName = guest
    ? guest.trim().slice(0, 100)
    : CONFIG.namaTamuDefault;

  const guestEl = document.getElementById("guest-name");
  if (guestEl) guestEl.textContent = guestName;

  const rsvpName = document.getElementById("rsvp-name");
  if (guest && rsvpName) rsvpName.value = guestName;
}

// 5. MUSIC
async function playMusic() {
  if (!music) return;

  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
    console.info("Musik menunggu interaksi pengguna.");
  }
}

function pauseMusic() {
  if (!music) return;
  music.pause();
  setMusicState(false);
}

function setMusicState(isPlaying) {
  if (!musicToggle || !musicIcon) return;

  musicToggle.classList.toggle("playing", isPlaying);
  musicIcon.textContent = isPlaying ? "♫" : "♪";
  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Matikan musik" : "Putar musik"
  );
}

if (musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (!music) return;
    music.paused ? playMusic() : pauseMusic();
  });
}

if (music) {
  music.addEventListener("ended", () => setMusicState(false));
  music.addEventListener("error", () => setMusicState(false));
}

// 6. COUNTDOWN
function updateCountdown() {
  const target = new Date(CONFIG.tanggalAcara).getTime();
  const distance = target - Date.now();

  const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  if (distance <= 0) {
    Object.values(elements).forEach(el => {
      if (el) el.textContent = "00";
    });
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  if (elements.days) elements.days.textContent = String(days).padStart(2, "0");
  if (elements.hours) elements.hours.textContent = String(hours).padStart(2, "0");
  if (elements.minutes) elements.minutes.textContent = String(minutes).padStart(2, "0");
  if (elements.seconds) elements.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 7. RSVP WHATSAPP (OPTIONAL)
if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("rsvp-name")?.value.trim();
    const status = document.getElementById("rsvp-status")?.value;
    const count = document.getElementById("rsvp-count")?.value;

    if (!name || !status) {
      alert("Mohon lengkapi formulir RSVP.");
      return;
    }

    const message = [
      "Assalamu'alaikum, saya ingin mengonfirmasi undangan walimatul khitan.",
      "",
      `Nama: ${name}`,
      `Konfirmasi: ${status}`,
      `Jumlah tamu: ${count} orang`,
      "",
      "Terima kasih."
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

// 8. WISHES
const WISH_STORAGE_KEY = "khitan-wishes-v1";

function getWishes() {
  try {
    return JSON.parse(localStorage.getItem(WISH_STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishes));
  } catch (error) {
    alert("Ucapan belum dapat disimpan di browser ini.");
  }
}

function renderWishes() {
  const container = document.getElementById("wishes-list");
  if (!container) return;

  container.replaceChildren();

  getWishes().forEach(wish => {
    const item = document.createElement("div");
    item.className = "wish-item";

    const name = document.createElement("strong");
    name.textContent = wish.name;

    const message = document.createElement("p");
    message.textContent = wish.message;

    item.append(name, message);
    container.appendChild(item);
  });
}

if (wishForm) {
  wishForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("wish-name")?.value.trim();
    const message = document.getElementById("wish-message")?.value.trim();

    if (!name || !message) return;

    const wishes = getWishes();
    wishes.unshift({
      name: name.slice(0, 60),
      message: message.slice(0, 500),
      date: new Date().toISOString()
    });

    saveWishes(wishes.slice(0, 100));
    renderWishes();
    wishForm.reset();
  });
}

// 9. REVEAL FADE IN / OUT
let revealObserver;

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(el => revealObserver.observe(el));
}

// 10. COPY BANK ACCOUNT
async function copyAccountNumber() {
  const accountEl = document.getElementById("gift-account");
  const button = document.getElementById("copy-account");

  if (!accountEl || !button) return;

  const accountNumber = accountEl.textContent.trim();
  const originalText = "Salin Nomor Rekening";

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(accountNumber);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = accountNumber;
      textarea.readOnly = true;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);

      const success = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (!success) throw new Error("Copy failed");
    }

    button.textContent = "✓ Berhasil Disalin!";
  } catch (error) {
    window.prompt("Salin nomor rekening berikut:", accountNumber);
  }

  setTimeout(() => {
    button.textContent = originalText;
  }, 2500);
}

const copyAccountBtn = document.getElementById("copy-account");
if (copyAccountBtn) {
  copyAccountBtn.addEventListener("click", copyAccountNumber);
}

// 11. AUTO SCROLL
let autoScrollFrame = null;
let autoScrollStopped = false;
let autoScrollStarted = false;
let lastFrameTime = 0;
let lastSectionIndex = -1;
let sectionPauseEnd = 0;

const AUTO_SCROLL_SPEED = 110; // pixel per detik
const SECTION_PAUSE = 1000;   // jeda tiap section (ms)

function stopAutoScroll() {
  autoScrollStopped = true;

  if (autoScrollFrame !== null) {
    cancelAnimationFrame(autoScrollFrame);
    autoScrollFrame = null;
  }
}

function autoScrollLoop(time) {
  if (autoScrollStopped) return;

  const sections = Array.from(
    document.querySelectorAll("#main-content .section")
  );

  if (!sections.length) {
    stopAutoScroll();
    return;
  }

  if (!lastFrameTime) lastFrameTime = time;

  const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
  lastFrameTime = time;

  const currentPosition = window.scrollY + window.innerHeight * 0.4;

  let index = sections.findIndex(section => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const bottom = top + section.offsetHeight;
    return currentPosition >= top && currentPosition < bottom;
  });

  if (index < 0) index = 0;

  if (index !== lastSectionIndex) {
    lastSectionIndex = index;
    sectionPauseEnd = time + SECTION_PAUSE;
  }

  if (time >= sectionPauseEnd) {
    window.scrollBy(0, AUTO_SCROLL_SPEED * delta);
  }

  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  if (window.scrollY >= maxScroll - 2) {
    stopAutoScroll();
    return;
  }

  autoScrollFrame = requestAnimationFrame(autoScrollLoop);
}

function startAutoScroll() {
  if (autoScrollStarted || autoScrollStopped) return;

  autoScrollStarted = true;
  lastFrameTime = 0;
  lastSectionIndex = -1;

  autoScrollFrame = requestAnimationFrame(autoScrollLoop);

  // Listener baru aktif setelah undangan dibuka,
  // jadi tidak mengganggu klik tombol pembuka.
  const stopEvents = ["touchstart", "wheel", "mousedown"];

  stopEvents.forEach(eventName => {
    window.addEventListener(eventName, stopAutoScroll, {
      passive: true,
      once: true
    });
  });

  window.addEventListener("keydown", event => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) {
      stopAutoScroll();
    }
  }, { once: true });
}

// 12. OPEN INVITATION
function openInvitation() {
  if (!cover || !mainContent) return;

  cover.classList.add("cover-opening");

  setTimeout(() => {
    cover.style.display = "none";
    mainContent.classList.remove("hidden");
    document.body.classList.remove("no-scroll");

    window.scrollTo({ top: 0, behavior: "instant" });

    if (musicToggle) musicToggle.classList.remove("hidden");

    playMusic();
    initReveal();

    // Auto-scroll dimulai setelah cover selesai dibuka
    setTimeout(startAutoScroll, 1000);
  }, 500);
}

if (openButton) {
  openButton.addEventListener("click", openInvitation);
}

// 13. START
function initInvitation() {
  setInvitationDetails();
  setGuestName();
  updateCountdown();
  renderWishes();
}

document.addEventListener("DOMContentLoaded", initInvitation);
