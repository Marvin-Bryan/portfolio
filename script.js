// Safe storage (some browsers block it)
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

// ===== Translations (EN default, ID optional) =====
const translations = {
  id: {
    "skip": "Langsung ke konten",
    "nav.about": "Tentang",
    "nav.work": "Karya",
    "nav.contact": "Kontak",
    "hero.status": "Terbuka untuk magang & posisi junior",
    "hero.hi": "Halo, saya",
    "hero.line1": "Saya merancang dan membangun",
    "hero.line2": "tampilan yang nyaman dipakai.",
    "hero.lead": "Junior Frontend & Web3 Developer. Saya sedang belajar membangun untuk web dan blockchain, dan saya peduli pada detail kecil yang membuat sesuatu mudah digunakan.",
    "hero.cta1": "Lihat karya saya",
    "hero.cta2": "Hubungi saya",
    "about.title": "Dari algoritma ke antarmuka.",
    "about.p1": "Saya sedang belajar front-end development, web development, dan Solidity di jaringan EVM. Saya sangat tertarik pada Web3 dan teknologi blockchain.",
    "about.p2": "Proyek-proyek kuliah melatih saya memecahkan masalah dengan C, C++, dan Python. Sekarang saya ingin mengubahnya menjadi produk yang benar-benar bisa dipakai orang, dengan tampilan yang jelas dan sederhana.",
    "about.skills": "Yang saya gunakan",
    "work.title": "Proyek pilihan",
    "work.code": "Lihat kode",
    "work.tag.algo": "Algoritma · C",
    "work.tag.cli": "Game CLI · Python",
    "work.tag.team": "Game Tim · C++",
    "work.tag.web": "Desain + Kode",
    "work.p1.title": "Traveling Salesman Problem",
    "work.p1.desc": "Enam algoritma untuk mencari rute terpendek melalui daftar kota: Brute Force, DFS, Branch and Bound, Greedy, Ant Colony Optimization, dan Algoritma Genetika. Jarak dihitung dengan rumus Haversine dari koordinat GPS asli.",
    "work.p2.title": "Manajerial Candi",
    "work.p2.desc": "Game manajemen candi berbasis command line dengan login, peran, manajemen sumber daya, laporan, serta simpan/muat ke CSV. Fungsi inti seperti sorting dan parsing CSV ditulis sendiri dari nol.",
    "work.p3.title": "Simulasi Pertempuran Kapal",
    "work.p3.desc": "Pertempuran kapal berbasis giliran di peta 21×21 dengan pergerakan, jangkauan serangan, nyawa, dan kapal musuh yang membalas. Dibuat bersama tim berempat; saya mengerjakan pengecekan koordinat dan tampilan peta.",
    "work.p4.title": "Portofolio Ini",
    "work.p4.desc": "Dirancang dan dibuat dari nol dengan HTML, CSS, dan JavaScript murni. Dilengkapi mode gelap, pilihan bahasa EN/ID, dan markup yang aksesibel.",
    "contact.title": "Ayo bikin sesuatu bersama.",
    "contact.lead": "Punya peluang kerja, proyek, atau sekadar ingin menyapa? Inbox saya selalu terbuka.",
    "footer.made": "Didesain & dikoding sendiri."
  }
};

// Save original English text from the HTML
const i18nEls = document.querySelectorAll("[data-i18n]");
translations.en = {};
i18nEls.forEach((el) => { translations.en[el.dataset.i18n] = el.textContent.trim(); });

const langBtn = document.getElementById("lang-toggle");

function setLang(lang) {
  i18nEls.forEach((el) => {
    const text = translations[lang][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.documentElement.lang = lang;
  langBtn.textContent = lang === "en" ? "ID" : "EN";
  langBtn.setAttribute("aria-label", lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English");
  store.set("lang", lang);
}

langBtn.addEventListener("click", () => {
  setLang(document.documentElement.lang === "en" ? "id" : "en");
});
setLang(store.get("lang") || "en");

// ===== Theme toggle =====
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("theme", next);
});

// ===== Nav border on scroll =====
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
  io.observe(el);
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
