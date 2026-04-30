const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function syncHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
}

function closeNav() {
  document.body.classList.remove("nav-open");
  navToggle?.setAttribute("aria-label", "เปิดเมนู");
  if (navToggle) {
    navToggle.innerHTML = '<i data-lucide="menu"></i>';
    refreshIcons();
  }
}

navToggle?.addEventListener("click", () => {
  document.body.classList.toggle("nav-open");
  const isOpen = document.body.classList.contains("nav-open");
  navToggle.setAttribute("aria-label", isOpen ? "ปิดเมนู" : "เปิดเมนู");
  navToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  refreshIcons();
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeNav();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
  }
});

document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});

window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("load", () => {
  syncHeader();
  refreshIcons();
});
