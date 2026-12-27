/* One source of content for all design versions: same texts, same videos. */
const G = {
  name: "גיא ארדיטי",
  role: "צלם, עורך וידאו וקולוריסט",
  tag: "מהצעד הראשון ועד הפריים האחרון",
  aboutTitle: "אני מי?",
  about: "מה הולך? אני גיא ואני בן 20. אני צלם ועורך וידאו, למדתי שנתיים במכללה לקולנוע ולאורך השנים צילמתי וערכתי קליפים, תמונות וסרטונים קצרים על רכבים, פרסומות ובעיקר סרטים קצרים עלילתי ודוקו כאחד",
  email: "mailto:guyrdt1@gmail.com",
  insta: "https://www.instagram.com/guy.rdt/",
  folio: "https://drive.google.com/drive/folders/14K2kmEmBD304gF3MFC4YXm6nJvHFwDGl?usp=sharing",
  portrait: "../assets/images/image01.jpg",
  bg: "../assets/images/bg.jpg",
  showreel: { id: "xLksFpUhAHQ", title: "שואוריל", poster: "../assets/videos/video01_thumbnail.jpg" },
  sections: [
    { key: "photo", title: "צילום וידאו", text: "צילום קליפים, סרטים קצרים וסרטי דוקו", videos: [
      { id: "TN0u6WOnHr0", title: "בריחה למסך הגדול", poster: "../assets/videos/video02_thumbnail.jpg" },
      { id: "oiZcj8sxfpI", title: "Coffee" },
      { id: "rq2QHwAIWyo", title: "אין יותר פוקוס" } ] },
    { key: "edit", title: "עריכת וידאו", text: "עריכה בפרימייר ברמה גבוהה המשלבת עיצוב פסקול", videos: [
      { id: "Ul3LBY1zbyk", title: "זמן שאול" },
      { id: "wPSV8HeW55s", title: "פרדיננד" },
      { id: "OoRHkOI18RA", title: "הצל שלה" } ] },
    { key: "color", title: "צבע", text: "מעצב את התמונה מחדש באמצעות שליטה מלאה בדווינצ'י", videos: [
      { id: "SQ5FZ0orKYg", title: "חמש דקות" },
      { id: "q41npP1d16Y", title: "נפילת סוכר" },
      { id: "IZ2W1T5Z2g4", title: "מיוחדת" } ] }
  ]
};

G.poster = v => v.poster || "https://i.ytimg.com/vi/" + v.id + "/maxresdefault.jpg";
G.all = () => [G.showreel, ...G.sections.flatMap(s => s.videos)];

G.frame = v => {
  const f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0&playsinline=1";
  f.title = v.title;
  f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  return f;
};

/* Full screen player, opened by any element with data-play="videoId". */
G.open = id => {
  const v = G.all().find(x => x.id === id);
  const box = document.createElement("div");
  box.className = "g-player";
  box.innerHTML = '<button class="g-close" aria-label="סגירה">✕</button><div class="g-screen"></div>';
  box.querySelector(".g-screen").append(G.frame(v));
  const close = () => { box.remove(); document.body.style.overflow = ""; removeEventListener("keydown", esc); };
  const esc = e => { if (e.key === "Escape") close(); };
  box.addEventListener("click", e => { if (!e.target.closest(".g-screen")) close(); });
  addEventListener("keydown", esc);
  document.body.style.overflow = "hidden";
  document.body.append(box);
  box.querySelector("button").focus();
};
document.addEventListener("click", e => {
  const t = e.target.closest("[data-play]");
  if (t) G.open(t.dataset.play);
});

/* Adds the class "in" when an element is reached. */
G.reveal = (selector = "[data-r]", options = { threshold: .15 }) => {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), options);
  document.querySelectorAll(selector).forEach(el => io.observe(el));
};

G.still = matchMedia("(prefers-reduced-motion: reduce)").matches;
