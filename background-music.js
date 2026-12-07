/**
 * PERSISTENT BACKGROUND MUSIC CONTROLLER
 * Continues seamlessly across all 7 sections, respects browser autoplay rules,
 * and supports play/pause, mute/unmute, and gentle volume ducking during voice notes.
 */

let musicInitialized = false;
let userInteracted = false;
const NORMAL_VOLUME = 0.45;
const DUCKED_VOLUME = 0.08;

function resolveMusicPath(filename) {
  if (!filename) return "assets/audio/background-music.mp3";
  if (filename.startsWith("http") || filename.startsWith("assets/")) return filename;
  return `assets/audio/${filename}`;
}

function updateMusicUI() {
  const audio = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("bg-music-toggle");
  const muteBtn = document.getElementById("bg-music-mute");
  const statusText = document.getElementById("music-status-text");
  if (!audio || !toggleBtn) return;

  const isPlaying = !audio.paused;
  toggleBtn.classList.toggle("is-playing", isPlaying);
  toggleBtn.setAttribute("aria-pressed", String(isPlaying));

  if (statusText) {
    if (!isPlaying) {
      statusText.textContent = "Music Off";
    } else if (audio.muted) {
      statusText.textContent = "Muted";
    } else {
      statusText.textContent = "Playing";
    }
  }

  if (muteBtn) {
    muteBtn.classList.toggle("hidden", !isPlaying);
    muteBtn.style.opacity = audio.muted ? "0.5" : "1";
  }
}

export function attemptAutoStartMusic() {
  const audio = document.getElementById("bg-audio");
  if (!audio || userInteracted) return;
  userInteracted = true;

  audio.volume = NORMAL_VOLUME;
  audio
    .play()
    .then(() => updateMusicUI())
    .catch(() => {
      // Browser blocked or missing file; user can manually toggle anytime
      updateMusicUI();
    });
}

export function duckBackgroundMusic() {
  const audio = document.getElementById("bg-audio");
  if (audio && !audio.paused) {
    audio.volume = DUCKED_VOLUME;
  }
}

export function restoreBackgroundMusic() {
  const audio = document.getElementById("bg-audio");
  if (audio) {
    audio.volume = NORMAL_VOLUME;
  }
}

export function initBackgroundMusic(config) {
  const audio = document.getElementById("bg-audio");
  if (!audio) return;

  const targetSrc = resolveMusicPath(config.backgroundMusic);
  if (audio.getAttribute("data-src") !== targetSrc) {
    const wasPlaying = !audio.paused;
    audio.setAttribute("data-src", targetSrc);
    audio.src = targetSrc;
    audio.volume = NORMAL_VOLUME;
    if (wasPlaying) {
      audio.play().catch(() => {});
    }
  }

  if (musicInitialized) return;
  musicInitialized = true;

  const toggleBtn = document.getElementById("bg-music-toggle");
  const muteBtn = document.getElementById("bg-music-mute");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      userInteracted = true;
      if (audio.paused) {
        audio.volume = NORMAL_VOLUME;
        audio
          .play()
          .then(() => updateMusicUI())
          .catch(() => updateMusicUI());
      } else {
        audio.pause();
        updateMusicUI();
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      updateMusicUI();
    });
  }

  audio.addEventListener("play", updateMusicUI);
  audio.addEventListener("pause", updateMusicUI);
}
