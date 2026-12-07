/**
 * SECTION 1: 3D GIFT BOX INTERACTION
 */

let isGiftOpened = false;

export function initGiftSection({ onGiftOpened, onStartExperience }) {
  const giftBtn = document.getElementById("gift-box-btn");
  const revealContent = document.getElementById("gift-reveal-content");
  const instructionText = document.getElementById("gift-instruction");
  const startBtn = document.getElementById("btn-start-experience");

  if (!giftBtn || !revealContent) return;

  giftBtn.addEventListener("click", () => {
    if (isGiftOpened) return;
    isGiftOpened = true;

    giftBtn.classList.add("is-opening");
    giftBtn.setAttribute("aria-disabled", "true");

    if (typeof onGiftOpened === "function") {
      onGiftOpened();
    }

    setTimeout(() => {
      giftBtn.classList.remove("is-opening");
      giftBtn.classList.add("is-opened");

      if (instructionText) {
        instructionText.textContent = "Your surprise has arrived!";
      }

      revealContent.classList.remove("hidden");
      revealContent.classList.add("reveal-animate");
    }, 450);
  });

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      if (typeof onStartExperience === "function") {
        onStartExperience();
      }
    });
  }
}

export function resetGiftSection() {
  isGiftOpened = false;
  const giftBtn = document.getElementById("gift-box-btn");
  const revealContent = document.getElementById("gift-reveal-content");
  const instructionText = document.getElementById("gift-instruction");

  if (giftBtn) {
    giftBtn.classList.remove("is-opening", "is-opened");
    giftBtn.removeAttribute("aria-disabled");
  }
  if (revealContent) {
    revealContent.classList.add("hidden");
    revealContent.classList.remove("reveal-animate");
  }
  if (instructionText && window.BIRTHDAY_CONFIG) {
    instructionText.textContent =
      window.BIRTHDAY_CONFIG.giftInstruction || "A little surprise is waiting for you...";
  }
}
