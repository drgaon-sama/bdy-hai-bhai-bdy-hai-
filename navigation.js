/**
 * SEQUENTIAL NAVIGATION CONTROLLER
 * Enforces the exact 7-step story order and prevents accidental skipping
 * or double-click race conditions during transitions.
 */

import { startFireworks, stopFireworks } from "./final-surprise.js";

let currentSectionIndex = 0;
let highestUnlockedIndex = 0;
let isTransitioning = false;

const SECTION_IDS = [
  "section-gift",
  "section-cake",
  "section-wheel",
  "section-letter",
  "section-gallery",
  "section-voice",
  "section-final"
];

/**
 * Updates the top progress dots indicator.
 */
function updateProgressDots(activeIndex) {
  const dots = document.querySelectorAll(".progress-dot");
  dots.forEach((dot, idx) => {
    dot.classList.remove("active", "completed");
    if (idx < activeIndex) {
      dot.classList.add("completed");
    } else if (idx === activeIndex) {
      dot.classList.add("active");
    }
  });
}

/**
 * Transitions smoothly to the target section index if unlocked.
 */
export function goToSection(targetIndex) {
  if (isTransitioning) return;
  if (targetIndex < 0 || targetIndex >= SECTION_IDS.length) return;

  // Prevent skipping ahead beyond the next sequential step
  if (targetIndex > highestUnlockedIndex + 1) return;

  if (targetIndex > highestUnlockedIndex) {
    highestUnlockedIndex = targetIndex;
  }

  const currentEl = document.getElementById(SECTION_IDS[currentSectionIndex]);
  const nextEl = document.getElementById(SECTION_IDS[targetIndex]);

  if (!nextEl || currentSectionIndex === targetIndex) return;

  isTransitioning = true;

  if (currentEl) {
    currentEl.classList.add("leaving");
  }

  setTimeout(() => {
    if (currentEl) {
      currentEl.classList.remove("active", "leaving", "entering");
      currentEl.classList.add("hidden");
    }

    nextEl.classList.remove("hidden");
    nextEl.classList.add("active", "entering");

    currentSectionIndex = targetIndex;
    updateProgressDots(currentSectionIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Trigger finale fireworks when arriving at Section 7
    if (targetIndex === 6) {
      startFireworks();
    } else {
      stopFireworks();
    }

    setTimeout(() => {
      nextEl.classList.remove("entering");
      isTransitioning = false;
    }, 550);
  }, 360);
}

/**
 * Resets progression back to Section 1 (The Gift Box).
 */
export function resetExperience() {
  highestUnlockedIndex = 0;
  SECTION_IDS.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("active", "entering", "leaving");
    if (idx === 0) {
      el.classList.remove("hidden");
      el.classList.add("active");
    } else {
      el.classList.add("hidden");
    }
  });
  currentSectionIndex = 0;
  updateProgressDots(0);
}

export function initNavigation() {
  updateProgressDots(0);
}
