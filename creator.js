/**
 * CREATOR MODE STUDIO (?mode=creator)
 * Provides a full visual editor, live experience preview, and downloadable
 * birthday-config.js + JSON export for static GitHub Pages deployment.
 */

import { getActiveConfig } from "./app.js";
import { resetExperience, goToSection } from "./navigation.js";
import { resetGiftSection } from "./gift.js";
import { resetBirthdayCake } from "./birthday-cake.js";
import { resetSpinWheel } from "./spin-wheel.js";
import { resetLoveLetter } from "./love-letter.js";

const DEFAULT_SNAPSHOT = JSON.parse(JSON.stringify(window.BIRTHDAY_CONFIG || {}));

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function initCreatorMode({ onConfigUpdated }) {
  document.body.classList.remove("mode-recipient");
  document.body.classList.add("mode-creator");

  const dashboard = document.getElementById("creator-dashboard");
  const experienceContainer = document.getElementById("experience-container");
  const returnPill = document.getElementById("btn-return-creator");

  if (dashboard) dashboard.classList.remove("hidden");
  if (experienceContainer) experienceContainer.classList.add("hidden");

  const cfg = getActiveConfig();

  // Bind scalar inputs
  const fieldMap = [
    ["cfg-recipientName", "recipientName"],
    ["cfg-giftInstruction", "giftInstruction"],
    ["cfg-welcomeTitle", "welcomeTitle"],
    ["cfg-welcomeMessage", "welcomeMessage"],
    ["cfg-birthdayMessage", "birthdayMessage"],
    ["cfg-letterHeading", "letterHeading"],
    ["cfg-letterSignoff", "letterSignoff"],
    ["cfg-finalHeadline", "finalHeadline"],
    ["cfg-finalMessage", "finalMessage"],
    ["cfg-signature", "signature"],
    ["cfg-backgroundMusic", "backgroundMusic"],
    ["cfg-voiceNote", "voiceNote"]
  ];

  function populateFormFields() {
    fieldMap.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.value = cfg[key] || "";
    });

    const letterBodyEl = document.getElementById("cfg-letterBody");
    if (letterBodyEl) {
      letterBodyEl.value = Array.isArray(cfg.letterBody)
        ? cfg.letterBody.join("\n\n")
        : cfg.letterBody || "";
    }

    renderWheelEditor();
    renderPhotosEditor();
  }

  fieldMap.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => {
      cfg[key] = el.value;
      onConfigUpdated();
    });
  });

  const letterBodyEl = document.getElementById("cfg-letterBody");
  if (letterBodyEl) {
    letterBodyEl.addEventListener("input", () => {
      cfg.letterBody = letterBodyEl.value
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      onConfigUpdated();
    });
  }

  // Wheel Surprises Repeater (5 segments)
  function renderWheelEditor() {
    const container = document.getElementById("cfg-wheel-list");
    if (!container) return;
    container.innerHTML = "";

    if (!Array.isArray(cfg.wheelSurprises)) cfg.wheelSurprises = [];
    while (cfg.wheelSurprises.length < 5) {
      cfg.wheelSurprises.push({ label: "New Surprise", title: "New Surprise", description: "" });
    }

    cfg.wheelSurprises.slice(0, 5).forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "repeater-card";
      card.innerHTML = `
        <div class="repeater-card-header"><span>Segment #${index + 1}</span></div>
        <label class="field-group">
          <span>Wheel Label (Short)</span>
          <input type="text" data-wheel-field="label" data-index="${index}" value="${escapeHtml(item.label || "")}" />
        </label>
        <label class="field-group">
          <span>Popup Title</span>
          <input type="text" data-wheel-field="title" data-index="${index}" value="${escapeHtml(item.title || "")}" />
        </label>
        <label class="field-group">
          <span>Surprise Description</span>
          <textarea rows="2" data-wheel-field="description" data-index="${index}">${escapeHtml(item.description || "")}</textarea>
        </label>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll("[data-wheel-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.getAttribute("data-index"));
        const prop = input.getAttribute("data-wheel-field");
        cfg.wheelSurprises[idx][prop] = input.value;
        onConfigUpdated();
      });
    });
  }

  // Photos Repeater
  function renderPhotosEditor() {
    const container = document.getElementById("cfg-photos-list");
    if (!container) return;
    container.innerHTML = "";

    if (!Array.isArray(cfg.photos)) cfg.photos = [];

    cfg.photos.forEach((photo, index) => {
      const card = document.createElement("div");
      card.className = "repeater-card";
      card.innerHTML = `
        <div class="repeater-card-header">
          <span>Photo #${index + 1}</span>
          <button type="button" class="btn-text-danger" data-remove-photo="${index}">Remove</button>
        </div>
        <label class="field-group">
          <span>Filename (in assets/images/photos/)</span>
          <input type="text" data-photo-field="filename" data-index="${index}" value="${escapeHtml(photo.filename || "")}" />
        </label>
        <label class="field-group">
          <span>Caption</span>
          <input type="text" data-photo-field="caption" data-index="${index}" value="${escapeHtml(photo.caption || "")}" />
        </label>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll("[data-photo-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.getAttribute("data-index"));
        const prop = input.getAttribute("data-photo-field");
        cfg.photos[idx][prop] = input.value;
        onConfigUpdated();
      });
    });

    container.querySelectorAll("[data-remove-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-remove-photo"));
        cfg.photos.splice(idx, 1);
        renderPhotosEditor();
        onConfigUpdated();
      });
    });
  }

  const addPhotoBtn = document.getElementById("btn-add-photo");
  if (addPhotoBtn) {
    addPhotoBtn.addEventListener("click", () => {
      cfg.photos.push({
        filename: `photo-${cfg.photos.length + 1}.jpg`,
        caption: "A beautiful memory together"
      });
      renderPhotosEditor();
      onConfigUpdated();
    });
  }

  // Live Preview Toggle
  const previewBtn = document.getElementById("btn-creator-preview");
  if (previewBtn) {
    previewBtn.addEventListener("click", () => {
      onConfigUpdated();
      resetGiftSection();
      resetBirthdayCake();
      resetSpinWheel();
      resetLoveLetter();
      resetExperience();
      goToSection(0);

      document.body.classList.add("previewing-live");
      if (dashboard) dashboard.classList.add("hidden");
      if (experienceContainer) experienceContainer.classList.remove("hidden");
      if (returnPill) returnPill.classList.remove("hidden");
    });
  }

  if (returnPill) {
    returnPill.addEventListener("click", () => {
      document.body.classList.remove("previewing-live");
      if (dashboard) dashboard.classList.remove("hidden");
      if (experienceContainer) experienceContainer.classList.add("hidden");
      returnPill.classList.add("hidden");
    });
  }

  // Export birthday-config.js
  const exportJsBtn = document.getElementById("btn-creator-export-js");
  if (exportJsBtn) {
    exportJsBtn.addEventListener("click", () => {
      const jsContent = `/**\n * CENTRAL BIRTHDAY CONFIGURATION FILE\n * Generated via Creator Mode Studio\n */\n\nwindow.BIRTHDAY_CONFIG = ${JSON.stringify(cfg, null, 2)};\n`;
      triggerDownload("birthday-config.js", jsContent, "application/javascript");
    });
  }

  // Export JSON
  const exportJsonBtn = document.getElementById("btn-creator-export-json");
  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      triggerDownload("birthday-config.json", JSON.stringify(cfg, null, 2), "application/json");
    });
  }

  // Reset to defaults
  const resetBtn = document.getElementById("btn-creator-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      Object.assign(cfg, JSON.parse(JSON.stringify(DEFAULT_SNAPSHOT)));
      populateFormFields();
      onConfigUpdated();
    });
  }

  populateFormFields();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
