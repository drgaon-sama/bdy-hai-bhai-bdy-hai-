/**
 * SECTION 2: INTERACTIVE BIRTHDAY CAKE & CONFETTI
 */

let isCakeCut = false;

function spawnCakeConfetti() {
  const container = document.getElementById("cake-confetti-layer");
  if (!container) return;

  const colors = ["#e88ca0", "#cfa649", "#b8a4d4", "#f7cad3", "#ff9f1c"];
  container.innerHTML = "";

  for (let i = 0; i < 36; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${8 + Math.random() * 84}%`;
    piece.style.top = `${Math.random() * 20}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.45}s`;
    container.appendChild(piece);
  }
}

export function initBirthdayCake({ onContinue }) {
  const cakeBtn = document.getElementById("cake-interactive-btn");
  const cakeSvg = document.getElementById("birthday-cake-svg");
  const feedback = document.getElementById("cake-wish-feedback");
  const continueBtn = document.getElementById("btn-cake-continue");

  if (!cakeBtn || !cakeSvg) return;

  cakeBtn.addEventListener("click", () => {
    if (isCakeCut) return;
    isCakeCut = true;

    cakeSvg.classList.add("is-cut");
    spawnCakeConfetti();

    setTimeout(() => {
      if (feedback) feedback.classList.remove("hidden");
      if (continueBtn) continueBtn.classList.remove("hidden");
    }, 650);
  });

  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      if (typeof onContinue === "function") {
        onContinue();
      }
    });
  }
}

export function resetBirthdayCake() {
  isCakeCut = false;
  const cakeSvg = document.getElementById("birthday-cake-svg");
  const feedback = document.getElementById("cake-wish-feedback");
  const continueBtn = document.getElementById("btn-cake-continue");
  const confetti = document.getElementById("cake-confetti-layer");

  if (cakeSvg) cakeSvg.classList.remove("is-cut");
  if (feedback) feedback.classList.add("hidden");
  if (continueBtn) continueBtn.classList.add("hidden");
  if (confetti) confetti.innerHTML = "";
}
