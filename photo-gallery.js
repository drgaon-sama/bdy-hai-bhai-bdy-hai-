/**
 * SECTION 5: POLAROID PHOTO GALLERY & LIGHTBOX
 * Loads local images from assets/images/photos/, supports portrait and
 * landscape orientations, graceful missing-image fallbacks, and keyboard/touch lightbox.
 */

import { formatWithRecipientName } from "./app.js";

let currentPhotos = [];
let activeLightboxIndex = 0;
let lightboxEventsBound = false;

function resolvePhotoPath(filename) {
  if (!filename) return "";
  if (filename.startsWith("http") || filename.startsWith("assets/") || filename.startsWith("data:")) {
    return filename;
  }
  return `assets/images/photos/${filename}`;
}

function updateLightboxView() {
  if (!currentPhotos.length) return;
  const item = currentPhotos[activeLightboxIndex];
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const counterEl = document.getElementById("lightbox-counter");

  if (imgEl) {
    imgEl.src = resolvePhotoPath(item.filename);
    imgEl.alt = item.caption || `Memory ${activeLightboxIndex + 1}`;
  }
  if (captionEl) {
    captionEl.textContent = item.caption || "";
  }
  if (counterEl) {
    counterEl.textContent = `${activeLightboxIndex + 1} / ${currentPhotos.length}`;
  }
}

function openLightbox(index) {
  const lightbox = document.getElementById("photo-lightbox");
  if (!lightbox || !currentPhotos.length) return;

  activeLightboxIndex = index;
  updateLightboxView();
  lightbox.classList.remove("hidden");

  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const showNav = currentPhotos.length > 1;
  if (prevBtn) prevBtn.classList.toggle("hidden", !showNav);
  if (nextBtn) nextBtn.classList.toggle("hidden", !showNav);
}

function closeLightbox() {
  const lightbox = document.getElementById("photo-lightbox");
  if (lightbox) lightbox.classList.add("hidden");
}

function showNextPhoto() {
  if (!currentPhotos.length) return;
  activeLightboxIndex = (activeLightboxIndex + 1) % currentPhotos.length;
  updateLightboxView();
}

function showPrevPhoto() {
  if (!currentPhotos.length) return;
  activeLightboxIndex = (activeLightboxIndex - 1 + currentPhotos.length) % currentPhotos.length;
  updateLightboxView();
}

function bindLightboxControls() {
  if (lightboxEventsBound) return;
  lightboxEventsBound = true;

  const lightbox = document.getElementById("photo-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", showPrevPhoto);
  if (nextBtn) nextBtn.addEventListener("click", showNextPhoto);

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNextPhoto();
    if (e.key === "ArrowLeft") showPrevPhoto();
  });
}

export function initPhotoGallery(config) {
  const grid = document.getElementById("polaroid-grid");
  if (!grid) return;

  const rawPhotos = Array.isArray(config.photos) ? config.photos : [];
  currentPhotos = rawPhotos.map((p) => ({
    filename: p.filename || "",
    caption: formatWithRecipientName(p.caption || "", config)
  }));

  grid.innerHTML = "";

  if (!currentPhotos.length) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "eyebrow-text";
    emptyMsg.textContent = "Add your favorite photos in birthday-config.js to display them here.";
    grid.appendChild(emptyMsg);
    return;
  }

  const tilts = [-2.4, 2.1, -1.6, 2.5, -2.0, 1.8];

  currentPhotos.forEach((photo, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-item";
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", `View photo: ${photo.caption || index + 1}`);
    card.style.transform = `rotate(${tilts[index % tilts.length]}deg)`;

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    const img = document.createElement("img");
    img.src = resolvePhotoPath(photo.filename);
    img.alt = photo.caption || `Birthday memory ${index + 1}`;
    img.loading = "lazy";

    img.addEventListener("error", () => {
      frame.innerHTML = `<div class="polaroid-fallback">Photo placeholder<br/><small>${photo.filename}</small></div>`;
    });

    frame.appendChild(img);

    const caption = document.createElement("p");
    caption.className = "polaroid-caption";
    caption.textContent = photo.caption;

    card.appendChild(frame);
    card.appendChild(caption);

    card.addEventListener("click", () => openLightbox(index));
    grid.appendChild(card);
  });

  bindLightboxControls();
}
