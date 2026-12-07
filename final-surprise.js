/**
 * SECTION 7: CINEMATIC BIRTHDAY FINALE & FIREWORKS CANVAS
 */

import { formatWithRecipientName } from "./app.js";

let fireworksAnimId = null;
let particles = [];

export function initFinalSurprise(config) {
  const headlineEl = document.getElementById("final-heading");
  const messageEl = document.getElementById("final-message-text");
  const signatureEl = document.getElementById("final-signature");

  if (headlineEl) {
    headlineEl.textContent = formatWithRecipientName(
      config.finalHeadline || "HAPPY BIRTHDAY, {NAME}!",
      config
    );
  }
  if (messageEl) {
    messageEl.textContent = formatWithRecipientName(config.finalMessage || "", config);
  }
  if (signatureEl) {
    signatureEl.textContent = formatWithRecipientName(
      config.signature || "Made with love.",
      config
    );
  }
}

export function startFireworks() {
  const canvas = document.getElementById("fireworks-canvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const palette = ["#e88ca0", "#cfa649", "#b8a4d4", "#ff9f7f", "#f7cad3"];

  function createBurst() {
    const cx = canvas.width * (0.2 + Math.random() * 0.6);
    const cy = canvas.height * (0.16 + Math.random() * 0.42);
    const color = palette[Math.floor(Math.random() * palette.length)];

    for (let i = 0; i < 34; i += 1) {
      const angle = (Math.PI * 2 * i) / 34;
      const speed = 1.4 + Math.random() * 2.8;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        radius: 2 + Math.random() * 2
      });
    }
  }

  let frameCounter = 0;
  createBurst();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    frameCounter += 1;
    if (frameCounter % 48 === 0) {
      createBurst();
    }

    particles = particles.filter((p) => p.alpha > 0.03);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03; // gentle gravity
      p.alpha *= 0.968;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    fireworksAnimId = requestAnimationFrame(animate);
  }

  stopFireworks();
  animate();
}

export function stopFireworks() {
  if (fireworksAnimId) {
    cancelAnimationFrame(fireworksAnimId);
    fireworksAnimId = null;
  }
  particles = [];
  const canvas = document.getElementById("fireworks-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
