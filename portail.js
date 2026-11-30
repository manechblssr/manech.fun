/**
 * Portail manech.fun : bascule français / anglais.
 * Choix : ?lang=, puis préférence mémorisée, puis langue du navigateur. Les liens vers le musée et la
 * galerie emportent la langue (?lang=en), que le musée sait lire.
 */
const KEY = "manech:langue";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); } catch { /* stockage indisponible */ } };

function initial() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "fr" || q === "en") return q;
  const saved = read();
  if (saved === "fr" || saved === "en") return saved;
  return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
}

const TITLES = { fr: "Manech Blossier — Musée & Galerie", en: "Manech Blossier — Museum & Gallery" };

function apply(lang) {
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
  for (const el of document.querySelectorAll("[data-fr]")) el.textContent = el.dataset[lang];
  const toggle = document.querySelector("[data-lang-toggle]");
  const other = lang === "fr" ? "en" : "fr";
  toggle.textContent = other.toUpperCase();
  toggle.lang = other;
  toggle.setAttribute("aria-label", lang === "fr" ? "English version" : "Version française");
  // le musée lit ?lang= ; la galerie est en français, le paramètre y est sans effet
  const musee = document.querySelector(".door--musee");
  musee.href = `https://musee.manech.fun/${lang === "en" ? "?lang=en" : ""}`;
}

let lang = initial();
apply(lang);
document.querySelector("[data-lang-toggle]").addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  write(lang);
  apply(lang);
});
