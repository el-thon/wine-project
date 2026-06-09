const header = document.querySelector("#siteHeader");
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#siteNav");
const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];
const reveals = document.querySelectorAll(".reveal");
const services = document.querySelectorAll(".service-item");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  const icon = menuToggle.querySelector(".material-symbols-outlined");
  icon.textContent = nav.classList.contains("open") ? "close" : "menu";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.querySelector(".material-symbols-outlined").textContent = "menu";
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)
  .forEach((section) => sectionObserver.observe(section));

services.forEach((button) => {
  button.addEventListener("click", () => {
    services.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
