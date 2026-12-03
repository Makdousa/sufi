const timelineEl = document.getElementById("timeline");
const detailEl = document.getElementById("detail");
const legendEl = document.getElementById("legend");
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightboxImg");
const lightboxCaptionEl = document.getElementById("lightboxCaption");
const lightboxCloseEl = document.getElementById("lightboxClose");

const activeCategories = new Set(Object.keys(CATEGORIES));
let selectedIndex = 0;

const sortedEvents = [...EVENTS].sort((a, b) =>
  a.sortDate.localeCompare(b.sortDate)
);

function renderLegend() {
  legendEl.innerHTML = "";
  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const btn = document.createElement("button");
    btn.innerHTML = `<span class="dot" style="background:${cat.color}"></span>${cat.label}`;
    btn.addEventListener("click", () => {
      if (activeCategories.has(key)) {
        activeCategories.delete(key);
      } else {
        activeCategories.add(key);
      }
      renderLegend();
      renderTimeline();
    });
    if (!activeCategories.has(key)) btn.classList.add("inactive");
    legendEl.appendChild(btn);
  });
}

function renderTimeline() {
  timelineEl.innerHTML = "";
  sortedEvents.forEach((ev, i) => {
    const cat = CATEGORIES[ev.category];
    const el = document.createElement("div");
    el.className = "event" + (i === selectedIndex ? " active" : "");
    if (!activeCategories.has(ev.category)) el.classList.add("hidden");
    el.innerHTML = `
      <div class="marker" style="background:${cat.color}"></div>
      <div class="ev-date">${ev.date}</div>
      <div class="ev-title">${ev.title}</div>
    `;
    el.addEventListener("click", () => {
      selectedIndex = i;
      renderTimeline();
      renderDetail();
    });
    timelineEl.appendChild(el);
  });
  const activeEl = timelineEl.querySelector(".event.active");
  if (activeEl) activeEl.scrollIntoView({ inline: "center", block: "nearest" });
}

function renderDetail() {
  const ev = sortedEvents[selectedIndex];
  const cat = CATEGORIES[ev.category];

  const imageColumn = ev.image
    ? `
      <div>
        <div class="image-box"><img src="${ev.image}" alt="${ev.title}"></div>
        ${ev.imageCaption ? `<div class="image-caption">${ev.imageCaption}</div>` : ""}
      </div>
    `
    : "";

  detailEl.className = "detail" + (ev.image ? "" : " no-image");
  detailEl.innerHTML = `
    ${imageColumn}
    <div>
      <span class="cat-badge" style="background:${cat.color}">${cat.label}</span>
      <div class="detail-date">${ev.date}</div>
      <h2>${ev.title}</h2>
      <p class="summary">${ev.summary}</p>
      ${ev.background ? `<div class="background"><strong>Background &amp; Context</strong><br>${ev.background}</div>` : ""}
    </div>
  `;

  const imgEl = detailEl.querySelector(".image-box img");
  if (imgEl) {
    imgEl.addEventListener("click", () =>
      openLightbox(ev.image, ev.title, ev.imageCaption)
    );
  }
}

function openLightbox(src, alt, caption) {
  lightboxImgEl.src = src;
  lightboxImgEl.alt = alt;
  lightboxCaptionEl.textContent = caption || "";
  lightboxEl.classList.add("open");
}

function closeLightbox() {
  lightboxEl.classList.remove("open");
  lightboxImgEl.src = "";
}

lightboxEl.addEventListener("click", closeLightbox);
lightboxCloseEl.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

renderLegend();
renderTimeline();
renderDetail();
