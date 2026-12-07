/**
 * SECTION 4: ROMANTIC ENVELOPE & VINTAGE STATIONERY LETTER
 */

import { formatWithRecipientName } from "./app.js";

let isEnvelopeOpened = false;
let letterListenerAttached = false;

function spawnFallingPetals() {
  const container = document.getElementById("petals-container");
  if (!container) return;

  container.innerHTML = "";
  for (let i = 0; i < 16; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal-flake";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${6 + Math.random() * 6}s`;
    petal.style.animationDelay = `${Math.random() * 5}s`;
    container.appendChild(petal);
  }
}

export function initLoveLetter(config) {
  const headingEl = document.getElementById("letter-heading");
  const bodyEl = document.getElementById("letter-body-content");
  const signoffEl = document.getElementById("letter-signoff");

  if (headingEl) {
    headingEl.textContent = formatWithRecipientName(
      config.letterHeading || "My Dearest {NAME},",
      config
    );
  }

  if (bodyEl) {
    bodyEl.innerHTML = "";
    const paragraphs = Array.isArray(config.letterBody)
      ? config.letterBody
      : String(config.letterBody || "").split(/\n\s*\n/);

    paragraphs.forEach((text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const p = document.createElement("p");
      p.textContent = formatWithRecipientName(trimmed, config);
      bodyEl.appendChild(p);
    });
  }

  if (signoffEl) {
    signoffEl.textContent = formatWithRecipientName(
      config.letterSignoff || "Forever yours ♥",
      config
    );
  }

  if (letterListenerAttached) return;
  letterListenerAttached = true;

  const envelopeBtn = document.getElementById("envelope-btn");
  const envelopeStage = document.getElementById("envelope-stage");
  const stationeryCard = document.getElementById("stationery-card");
  const continueBtn = document.getElementById("btn-letter-continue");
  const instruction = document.getElementById("letter-instruction");

  if (!envelopeBtn) return;

  envelopeBtn.addEventListener("click", () => {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    envelopeBtn.classList.add("is-open");
    envelopeBtn.setAttribute("aria-expanded", "true");
    spawnFallingPetals();

    setTimeout(() => {
      if (envelopeStage) envelopeStage.classList.add("hidden");
      if (instruction) instruction.classList.add("hidden");
      if (stationeryCard) {
        stationeryCard.classList.remove("hidden");
        stationeryCard.classList.add("reveal-animate");
      }
      if (continueBtn) continueBtn.classList.remove("hidden");
    }, 780);
  });
}

export function resetLoveLetter() {
  isEnvelopeOpened = false;
  const envelopeBtn = document.getElementById("envelope-btn");
  const envelopeStage = document.getElementById("envelope-stage");
  const stationeryCard = document.getElementById("stationery-card");
  const continueBtn = document.getElementById("btn-letter-continue");
  const instruction = document.getElementById("letter-instruction");
  const petals = document.getElementById("petals-container");

  if (envelopeBtn) {
    envelopeBtn.classList.remove("is-open");
    envelopeBtn.setAttribute("aria-expanded", "false");
  }
  if (envelopeStage) envelopeStage.classList.remove("hidden");
  if (instruction) instruction.classList.remove("hidden");
  if (stationeryCard) {
    stationeryCard.classList.add("hidden");
    stationeryCard.classList.remove("reveal-animate");
  }
  if (continueBtn) continueBtn.classList.add("hidden");
  if (petals) petals.innerHTML = "";
}
