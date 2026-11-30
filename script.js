
/* =========================================
   WALIMATUL KHITAN - JAVASCRIPT
========================================= */

/* =========================================
   1. CONFIGURATION
   EDIT DETAIL UNDANGAN DI BAGIAN INI
========================================= */

const CONFIG = {
  namaAnak: "Muhammad Al-Fatih",
  namaKeluarga: "Keluarga Bapak Ahmad",

  // Format: YYYY-MM-DDTHH:mm:ss+07:00
  tanggalAcara: "2026-12-20T10:00:00+07:00",

  tanggalTeks: "Minggu, 20 Desember 2026",
  waktuAcara: "10.00 WIB – Selesai",

  lokasi: "Kediaman Keluarga",
  alamat: "Jl. Contoh No. 123, Bandung",

  whatsapp: "6281234567890",

  googleMaps: "https://maps.google.com/?q=Bandung",

  namaTamuDefault: "Bapak / Ibu / Saudara"
};


/* =========================================
   2. DOM ELEMENTS
========================================= */

const cover = document.getElementById("cover");
const mainContent = document.getElementById("main-content");

const openButton = document.getElementById("open-invitation");

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");

const rsvpForm = document.getElementById("rsvp-form");
const wishForm = document.getElementById("wish-form");


/* =========================================
   3. INIT INVITATION
========================================= */

function initInvitation() {
  setInvitationDetails();
  setGuestName();
  updateCountdown();
  renderWishes();
}

function setInvitationDetails() {
  document.getElementById("child-name").textContent = CONFIG.namaAnak;

  document.getElementById("closing-family").textContent =
    `${CONFIG.namaAnak} & ${CONFIG.namaKeluarga}`;

  document.getElementById("event-date").textContent =
    CONFIG.tanggalTeks;

  document.getElementById("event-time").textContent =
    CONFIG.waktuAcara;

  document.getElementById("event-location").textContent =
    CONFIG.lokasi;

  document.getElementById("event-address").textContent =
    CONFIG.alamat;

  document.getElementById("maps-button").href =
    CONFIG.googleMaps;
}


/* =========================================
   4. GUEST PERSONALIZATION
   URL: ?to=Nama%20Tamu
========================================= */

function setGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");

  const guestName = guest
    ? guest.trim().slice(0, 100)
    : CONFIG.namaTamuDefault;

  document.getElementById("guest-name").textContent = guestName;

  // Prefill nama RSVP bila nama tamu tersedia
  if (guest && document.getElementById("rsvp-name")) {
    document.getElementById("rsvp-name").value = guestName;
  }
}


/* =========================================
   5. OPEN INVITATION
========================================= */

async function openInvitation() {
  cover.classList.add("cover-opening");

  setTimeout(() => {
    cover.style.display = "none";
    mainContent.classList.remove("hidden");
    document.body.classList.remove("no-scroll");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    musicToggle.classList.remove("hidden");

    // Mulai musik setelah user menekan tombol
    playMusic();

    // Aktifkan animasi section
    initReveal();
  }, 500);
}

openButton.addEventListener("click", openInvitation);


/* =========================================
   6. GAMELAN MUSIC
========================================= */

async function playMusic() {
  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
    console.info("Musik menunggu interaksi pengguna.");
  }
}

function pauseMusic() {
  music.pause();
  setMusicState(false);
}

function setMusicState(isPlaying) {
  musicToggle.classList.toggle("playing", isPlaying);

  musicIcon.textContent = isPlaying ? "♫" : "♪";

  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Matikan musik" : "Putar musik"
  );
}

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await playMusic();
  } else {
    pauseMusic();
  }
});

music.addEventListener("ended", () => {
  setMusicState(false);
});

music.addEventListener("error", () => {
  setMusicState(false);
});


/* =========================================
   7. COUNTDOWN
========================================= */

function updateCountdown() {
  const target = new Date(CONFIG.tanggalAcara).getTime();
  const now = Date.now();
  const distance = target - now;

  const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  if (distance <= 0) {
    Object.values(elements).forEach(el => {
      el.textContent = "00";
    });
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  elements.days.textContent = String(days).padStart(2, "0");
  elements.hours.textContent = String(hours).padStart(2, "0");
  elements.minutes.textContent = String(minutes).padStart(2, "0");
  elements.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================================
   8. RSVP WHATSAPP
========================================= */

rsvpForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("rsvp-name").value.trim();
  const status = document.getElementById("rsvp-status").value;
  const count = document.getElementById("rsvp-count").value;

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


/* =========================================
   9. WISHES / BUKU UCAPAN
   Penyimpanan lokal browser
========================================= */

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
  const wishes = getWishes();

  container.replaceChildren();

  wishes.forEach(wish => {
    const item = document.createElement("div");
    item.className = "wish-item";

    const nameElement = document.createElement("strong");
    nameElement.textContent = wish.name;

    const messageElement = document.createElement("p");
    messageElement.textContent = wish.message;

    item.append(nameElement, messageElement);
    container.appendChild(item);
  });
}

wishForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("wish-name").value.trim();
  const message = document.getElementById("wish-message").value.trim();

  if (!name || !message) return;

  const wishes = getWishes();

  wishes.unshift({
    name: name.slice(0, 60),
    message: message.slice(0, 500),
    date: new Date().toISOString()
  });

  // Maksimum 100 ucapan per browser
  saveWishes(wishes.slice(0, 100));

  renderWishes();
  wishForm.reset();
});


/* =========================================
   10. SCROLL REVEAL
========================================= */

function initReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(el => observer.observe(el));
}


/* =========================================
   11. START
========================================= */

document.addEventListener("DOMContentLoaded", initInvitation);

// KADO - SALIN NOMOR REKENING
const copyAccountBtn = document.getElementById("copy-account");

if (copyAccountBtn) {
  copyAccountBtn.addEventListener("click", function () {
    const accountNumber = document.getElementById("gift-account").textContent.trim();

    const tempInput = document.createElement("textarea");
    tempInput.value = accountNumber;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);

    tempInput.select();
    tempInput.setSelectionRange(0, 99999);

    try {
      const success = document.execCommand("copy");
      copyAccountBtn.textContent = success
        ? "Berhasil Disalin!"
        : "Silakan salin manual";

    } catch (error) {
      copyAccountBtn.textContent = "Salin manual ya";
    }

    document.body.removeChild(tempInput);

    setTimeout(() => {
      copyAccountBtn.textContent = "Salin Nomor Rekening";
    }, 2000);
  });
}
// ===== AUTO FADE IN & FADE OUT SAAT SCROLL =====
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    "section, .section, .content-section, .gallery, .event-card, .countdown, .gift, .closing"
  );

  targets.forEach(el => {
    el.classList.add("fade-scroll");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target;

      if (entry.isIntersecting) {
        el.classList.remove("fade-out");
        el.classList.add("visible");
      } else {
        el.classList.remove("visible");
        el.classList.add("fade-out");
      }
    });
  }, {
    threshold: 0.12
  });

  targets.forEach(el => observer.observe(el));
});
