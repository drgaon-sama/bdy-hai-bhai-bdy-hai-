/**
 * APP ENTRY POINT & ORCHESTRATOR
 * Initializes configuration, ambient effects, background music,
 * all 7 interactive sections, and Creator/Recipient mode routing.
 */

import { initNavigation, goToSection, resetExperience } from "./navigation.js";
import { initBackgroundMusic, attemptAutoStartMusic } from "./background-music.js";
import { initGiftSection, resetGiftSection } from "./gift.js";
import { initBirthdayCake, resetBirthdayCake } from "./birthday-cake.js";
import { initSpinWheel, resetSpinWheel } from "./spin-wheel.js";
import { initLoveLetter, resetLoveLetter } from "./love-letter.js";
import { initPhotoGallery } from "./photo-gallery.js";
import { initVoiceNote, stopVoiceNote } from "./voice-note.js";
import { initFinalSurprise, stopFireworks } from "./final-surprise.js";
import { initCreatorMode } from "./creator.js";

/**
 * Replaces {NAME} token in any string with the configured recipient name.
 */
export function formatWithRecipientName(template, config) {
  const name = (config.recipientName || "My Love").trim();
  return String(template || "").replace(/\{NAME\}/gi, name);
}

/**
 * Safely retrieves the active birthday configuration object.
 */
export function getActiveConfig() {
  return window.BIRTHDAY_CONFIG || {};
}

/**
 * Creates gentle floating hearts and sparkles in the background.
 */
function initAmbientParticles() {
  const container = document.getElementById("ambient-particles");
  if (!container) return;

  const symbols = ["♥", "✦", "♡", "·"];
  const colors = ["#e88ca0", "#cfa649", "#b8a4d4", "#f29bab"];
  const count = window.innerWidth < 480 ? 14 : 22;

  container.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("span");
    particle.className = "ambient-particle";
    particle.textContent = symbols[i % symbols.length];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${12 + Math.random() * 12}px`;
    particle.style.color = colors[i % colors.length];
    const duration = 12 + Math.random() * 12;
    const delay = Math.random() * 12;
    particle.style.animation = `floatUpSlow ${duration}s linear ${delay}s infinite`;
    container.appendChild(particle);
  }
}

/**
 * Applies configuration values across all 7 sections.
 */
export function renderConfiguredContent() {
  const config = getActiveConfig();

  // Document title
  document.title = `Happy Birthday, ${config.recipientName || "Special One"}!`;

  // Section 1: Gift Box
  const giftInstruction = document.getElementById("gift-instruction");
  const giftHeading = document.getElementById("gift-heading");
  const giftWelcome = document.getElementById("gift-welcome-text");
  if (giftInstruction) giftInstruction.textContent = config.giftInstruction || "A little surprise is waiting for you...";
  if (giftHeading) giftHeading.textContent = formatWithRecipientName(config.welcomeTitle || "Happy Birthday, {NAME}!", config);
  if (giftWelcome) giftWelcome.textContent = config.welcomeMessage || "";

  // Section 2: Cake
  const cakeHeading = document.getElementById("cake-heading");
  if (cakeHeading) {
    cakeHeading.textContent = formatWithRecipientName(config.birthdayMessage || "Happy Birthday, {NAME}!", config);
  }

  // Section 3: Spin Wheel
  initSpinWheel(config);

  // Section 4: Love Letter
  initLoveLetter(config);

  // Section 5: Photo Gallery
  initPhotoGallery(config);

  // Section 6: Voice Message
  initVoiceNote(config);

  // Section 7: Final Surprise
  initFinalSurprise(config);

  // Background Music Source
  initBackgroundMusic(config);
}

/**
 * Full replay handler triggered from Section 7.
 */
function handleFullReplay() {
  stopVoiceNote();
  stopFireworks();
  resetGiftSection();
  resetBirthdayCake();
  resetSpinWheel();
  resetLoveLetter();
  resetExperience();
  goToSection(0);
}

/**
 * Initializes the application on DOM ready.
 */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const isCreatorMode = params.get("mode") === "creator";

  initAmbientParticles();
  initNavigation();

  initGiftSection({
    onGiftOpened: () => {
      attemptAutoStartMusic();
    },
    onStartExperience: () => {
      attemptAutoStartMusic();
      goToSection(1);
    }
  });

  initBirthdayCake({
    onContinue: () => goToSection(2)
  });

  // Render initial configuration into DOM
  renderConfiguredContent();

  // Wire remaining section continue & replay actions
  const btnWheelContinue = document.getElementById("btn-wheel-continue");
  const btnWheelModalContinue = document.getElementById("btn-wheel-modal-continue");
  const btnLetterContinue = document.getElementById("btn-letter-continue");
  const btnGalleryContinue = document.getElementById("btn-gallery-continue");
  const btnVoiceContinue = document.getElementById("btn-voice-continue");
  const btnReplay = document.getElementById("btn-replay-experience");

  if (btnWheelContinue) {
    btnWheelContinue.addEventListener("click", () => goToSection(3));
  }
  if (btnWheelModalContinue) {
    btnWheelModalContinue.addEventListener("click", () => {
      const modal = document.getElementById("wheel-result-modal");
      if (modal) modal.classList.add("hidden");
      goToSection(3);
    });
  }
  if (btnLetterContinue) {
    btnLetterContinue.addEventListener("click", () => goToSection(4));
  }
  if (btnGalleryContinue) {
    btnGalleryContinue.addEventListener("click", () => goToSection(5));
  }
  if (btnVoiceContinue) {
    btnVoiceContinue.addEventListener("click", () => {
      stopVoiceNote();
      goToSection(6);
    });
  }
  if (btnReplay) {
    btnReplay.addEventListener("click", handleFullReplay);
  }

  // Activate Creator Mode if ?mode=creator is present
  if (isCreatorMode) {
    initCreatorMode({
      onConfigUpdated: () => {
        renderConfiguredContent();
      }
    });
  }
});
