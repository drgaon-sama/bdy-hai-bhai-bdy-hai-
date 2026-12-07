/**
 * SECTION 3: 5-SEGMENT INTERACTIVE SURPRISE WHEEL
 * Accurately calculates winning segment based on final rotation angle
 * relative to the fixed top pointer (0° / 360° at 12 o'clock).
 */

import { formatWithRecipientName } from "./app.js";

let currentRotation = 0;
let isSpinning = false;
let wheelInitialized = false;

const SEGMENT_COLORS = [
  "#f7cad3", // Blush Pink
  "#e9dff5", // Soft Lavender
  "#fce8d5", // Warm Cream Peach
  "#f2b2bf", // Dusty Rose
  "#f6e7c1"  // Champagne Gold
];

/**
 * Converts polar coordinates to SVG cartesian coordinates.
 */
function polarToCartesian(cx, cy, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians)
  };
}

/**
 * Creates an SVG wedge path from startAngle to endAngle (0 deg = 12 o'clock).
 */
function describeWedge(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M", cx, cy,
    "L", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    "Z"
  ].join(" ");
}

/**
 * Renders the 5 segments dynamically from config.wheelSurprises.
 */
function renderWheelSegments(surprises) {
  const svg = document.getElementById("surprise-wheel-svg");
  if (!svg) return;

  svg.innerHTML = "";
  const cx = 180;
  const cy = 180;
  const radius = 176;
  const segmentAngle = 360 / 5; // 72 degrees each

  surprises.slice(0, 5).forEach((item, index) => {
    const startAngle = index * segmentAngle;
    const endAngle = startAngle + segmentAngle;
    const midAngle = startAngle + segmentAngle / 2;

    // Wedge slice
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", describeWedge(cx, cy, radius, startAngle, endAngle));
    path.setAttribute("fill", SEGMENT_COLORS[index % SEGMENT_COLORS.length]);
    path.setAttribute("stroke", "#ffffff");
    path.setAttribute("stroke-width", "2");
    svg.appendChild(path);

    // Segment text label positioned along radial bisector
    const labelPos = polarToCartesian(cx, cy, radius * 0.62, midAngle);
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", labelPos.x);
    text.setAttribute("y", labelPos.y);
    text.setAttribute("fill", "#3d282e");
    text.setAttribute("font-size", "11.5");
    text.setAttribute("font-weight", "600");
    text.setAttribute("font-family", "Plus Jakarta Sans, sans-serif");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");

    // Rotate label radially so it reads cleanly outward/inward
    const textRotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;
    text.setAttribute("transform", `rotate(${textRotation}, ${labelPos.x}, ${labelPos.y})`);

    const rawLabel = item.label || `Surprise ${index + 1}`;
    text.textContent = rawLabel.length > 18 ? `${rawLabel.slice(0, 16)}…` : rawLabel;
    svg.appendChild(text);
  });
}

/**
 * Computes which segment index (0..4) sits beneath the top 12 o'clock pointer
 * after rotating clockwise by `totalDegrees`.
 */
function getWinningSegmentIndex(totalDegrees) {
  const normalized = ((totalDegrees % 360) + 360) % 360;
  // Because the wheel rotates clockwise, the angle at the 12 o'clock pointer
  // corresponds to (360 - normalized) % 360 in the wheel's unrotated coordinates.
  const pointerAngleOnWheel = (360 - normalized) % 360;
  const segmentAngle = 360 / 5; // 72 deg
  return Math.floor(pointerAngleOnWheel / segmentAngle) % 5;
}

export function initSpinWheel(config) {
  const surprises =
    Array.isArray(config.wheelSurprises) && config.wheelSurprises.length === 5
      ? config.wheelSurprises
      : [
          { label: "Surprise 1", title: "Surprise 1", description: "You are amazing!" },
          { label: "Surprise 2", title: "Surprise 2", description: "Sending love!" },
          { label: "Surprise 3", title: "Surprise 3", description: "Big virtual hug!" },
          { label: "Surprise 4", title: "Surprise 4", description: "Secret smile!" },
          { label: "Surprise 5", title: "Surprise 5", description: "Extra birthday wish!" }
        ];

  renderWheelSegments(surprises);

  if (wheelInitialized) return;
  wheelInitialized = true;

  const spinBtn = document.getElementById("btn-spin-wheel");
  const continueBtn = document.getElementById("btn-wheel-continue");
  const wheelSvg = document.getElementById("surprise-wheel-svg");
  const modal = document.getElementById("wheel-result-modal");
  const modalTitle = document.getElementById("wheel-modal-title");
  const modalDesc = document.getElementById("wheel-modal-description");

  if (!spinBtn || !wheelSvg) return;

  spinBtn.addEventListener("click", () => {
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.disabled = true;

    const activeSurprises =
      (window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.wheelSurprises) || surprises;

    // Spin between 5 and 7 full rotations + random offset avoiding exact border lines
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 3));
    const randomOffset = Math.floor(Math.random() * 360);
    currentRotation += extraSpins + randomOffset;

    wheelSvg.style.transition = "transform 4.2s cubic-bezier(0.15, 0.85, 0.22, 1)";
    wheelSvg.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
      const winnerIndex = getWinningSegmentIndex(currentRotation);
      const winner = activeSurprises[winnerIndex] || activeSurprises[0];
      const cfg = window.BIRTHDAY_CONFIG || {};

      if (modalTitle) {
        modalTitle.textContent = formatWithRecipientName(winner.title || winner.label, cfg);
      }
      if (modalDesc) {
        modalDesc.textContent = formatWithRecipientName(winner.description || "", cfg);
      }
      if (modal) {
        modal.classList.remove("hidden");
      }
      if (continueBtn) {
        continueBtn.classList.remove("hidden");
      }

      isSpinning = false;
      spinBtn.disabled = false;
      spinBtn.querySelector("span").textContent = "Spin Again";
    }, 4350);
  });
}

export function resetSpinWheel() {
  isSpinning = false;
  currentRotation = 0;
  const wheelSvg = document.getElementById("surprise-wheel-svg");
  const spinBtn = document.getElementById("btn-spin-wheel");
  const continueBtn = document.getElementById("btn-wheel-continue");
  const modal = document.getElementById("wheel-result-modal");

  if (wheelSvg) {
    wheelSvg.style.transition = "none";
    wheelSvg.style.transform = "rotate(0deg)";
  }
  if (spinBtn) {
    spinBtn.disabled = false;
    spinBtn.querySelector("span").textContent = "Spin the Wheel";
  }
  if (continueBtn) continueBtn.classList.add("hidden");
  if (modal) modal.classList.add("hidden");
}
