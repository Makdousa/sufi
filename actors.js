const actorsListEl = document.getElementById("actorsList");
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightboxImg");
const lightboxCaptionEl = document.getElementById("lightboxCaption");
const lightboxCloseEl = document.getElementById("lightboxClose");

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

function renderActors() {
  actorsListEl.innerHTML = "";
  ACTOR_SECTIONS.forEach((section) => {
    const heading = document.createElement("h2");
    heading.className = "actors-section-title";
    heading.textContent = section.title;
    actorsListEl.appendChild(heading);

    section.actors.forEach((actor) => {
      const card = document.createElement("div");
      card.className = "detail actor-detail" + (actor.image ? "" : " no-image");

      const imageColumn = actor.image
        ? `
          <div>
            <div class="image-box"><img src="${actor.image}" alt="${actor.name}"></div>
            ${actor.imageCaption ? `<div class="image-caption">${actor.imageCaption}</div>` : ""}
          </div>
        `
        : "";

      card.innerHTML = `
        ${imageColumn}
        <div>
          <h3>${actor.name}</h3>
          <p>${actor.role}</p>
        </div>
      `;

      const imgEl = card.querySelector(".image-box img");
      if (imgEl) {
        imgEl.addEventListener("click", () =>
          openLightbox(actor.image, actor.name, actor.imageCaption)
        );
      }

      actorsListEl.appendChild(card);
    });
  });
}

renderActors();
