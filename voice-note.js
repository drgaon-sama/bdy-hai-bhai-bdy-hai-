/**
 * SECTION 6: VOICE MESSAGE AUDIO PLAYER
 * Plays local voice recording independently while gently ducking
 * background music volume when active.
 */

import { duckBackgroundMusic, restoreBackgroundMusic } from "./background-music.js";

let voiceBound = false;

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function resolveAudioPath(filename) {
  if (!filename) return "assets/audio/voice-note.mp3";
  if (filename.startsWith("http") || filename.startsWith("assets/")) return filename;
  return `assets/audio/${filename}`;
}

export function stopVoiceNote() {
  const audio = document.getElementById("voice-audio");
  const waveform = document.getElementById("voice-waveform");
  const playIcon = document.getElementById("voice-icon-play");
  const pauseIcon = document.getElementById("voice-icon-pause");

  if (audio && !audio.paused) {
    audio.pause();
  }
  if (waveform) waveform.classList.remove("is-playing");
  if (playIcon) playIcon.classList.remove("hidden");
  if (pauseIcon) pauseIcon.classList.add("hidden");
  restoreBackgroundMusic();
}

export function initVoiceNote(config) {
  const audio = document.getElementById("voice-audio");
  const errorMsg = document.getElementById("voice-error-msg");
  if (!audio) return;

  const newSrc = resolveAudioPath(config.voiceNote);
  if (audio.getAttribute("data-src") !== newSrc) {
    audio.setAttribute("data-src", newSrc);
    audio.src = newSrc;
    if (errorMsg) errorMsg.classList.add("hidden");
  }

  if (voiceBound) return;
  voiceBound = true;

  const playPauseBtn = document.getElementById("btn-voice-play-pause");
  const replayBtn = document.getElementById("btn-voice-replay");
  const progressBar = document.getElementById("voice-progress-bar");
  const currentTimeEl = document.getElementById("voice-current-time");
  const totalTimeEl = document.getElementById("voice-total-time");
  const waveform = document.getElementById("voice-waveform");
  const playIcon = document.getElementById("voice-icon-play");
  const pauseIcon = document.getElementById("voice-icon-pause");

  function syncPlayStateUI(isPlaying) {
    if (waveform) waveform.classList.toggle("is-playing", isPlaying);
    if (playIcon) playIcon.classList.toggle("hidden", isPlaying);
    if (pauseIcon) pauseIcon.classList.toggle("hidden", !isPlaying);
    if (playPauseBtn) {
      playPauseBtn.setAttribute("aria-label", isPlaying ? "Pause voice message" : "Play voice message");
    }
  }

  audio.addEventListener("loadedmetadata", () => {
    if (totalTimeEl) totalTimeEl.textContent = formatDuration(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (currentTimeEl) currentTimeEl.textContent = formatDuration(audio.currentTime);
    if (progressBar && audio.duration > 0) {
      progressBar.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  audio.addEventListener("ended", () => {
    syncPlayStateUI(false);
    restoreBackgroundMusic();
  });

  audio.addEventListener("error", () => {
    syncPlayStateUI(false);
    restoreBackgroundMusic();
    if (errorMsg) {
      errorMsg.textContent =
        "Voice recording file not found yet. Add your audio file to assets/audio/voice-note.mp3.";
      errorMsg.classList.remove("hidden");
    }
  });

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      if (audio.paused) {
        duckBackgroundMusic();
        audio
          .play()
          .then(() => {
            syncPlayStateUI(true);
            if (errorMsg) errorMsg.classList.add("hidden");
          })
          .catch(() => {
            syncPlayStateUI(false);
            restoreBackgroundMusic();
            if (errorMsg) {
              errorMsg.textContent =
                "Unable to play audio. Please check that assets/audio/voice-note.mp3 exists.";
              errorMsg.classList.remove("hidden");
            }
          });
      } else {
        audio.pause();
        syncPlayStateUI(false);
        restoreBackgroundMusic();
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      audio.currentTime = 0;
      duckBackgroundMusic();
      audio
        .play()
        .then(() => syncPlayStateUI(true))
        .catch(() => syncPlayStateUI(false));
    });
  }

  if (progressBar) {
    progressBar.addEventListener("input", () => {
      if (audio.duration > 0) {
        audio.currentTime = (Number(progressBar.value) / 100) * audio.duration;
      }
    });
  }
}
