import { musicList } from "./data.js";

const audio = document.getElementById("audio");
const musicNameEl = document.getElementById("music-name");
const artistNameEl = document.getElementById("artist-name");
const playPauseBtn = document.getElementById("play-pause-btn");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const range = document.getElementById("range");
const progressFill = document.getElementById("progress-fill");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");
const musicIcon = document.getElementById("music-icon");

let currentIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return "00:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
}

function loadMusic(index) {
  const track = musicList[index];
  musicNameEl.textContent = track.musicName;
  artistNameEl.textContent = track.artistName;
  audio.src = track.musicPath;

  range.value = 0;
  progressFill.style.width = "0%";
  currentTimeEl.textContent = "00:00";
  totalTimeEl.textContent = "00:00";
}

function playMusic() {
  audio.play();
  isPlaying = true;
  playIcon.classList.add("hidden");
  pauseIcon.classList.remove("hidden");
  musicIcon.classList.add("scale-110");
}

function pauseMusic() {
  audio.pause();
  isPlaying = false;
  playIcon.classList.remove("hidden");
  pauseIcon.classList.add("hidden");
  musicIcon.classList.remove("scale-110");
}

playPauseBtn.addEventListener("click", () => {
  isPlaying ? pauseMusic() : playMusic();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % musicList.length;
  loadMusic(currentIndex);
  playMusic();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + musicList.length) % musicList.length;
  loadMusic(currentIndex);
  playMusic();
});

audio.addEventListener("loadedmetadata", () => {
  range.max = audio.duration;
  totalTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  range.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
  const percent = (audio.currentTime / audio.duration) * 100 || 0;
  progressFill.style.width = `${percent}%`;
});

range.addEventListener("input", () => {
  audio.currentTime = range.value;
  const percent = (range.value / range.max) * 100 || 0;
  progressFill.style.width = `${percent}%`;
});

audio.addEventListener("ended", () => {
  nextBtn.click();
});

loadMusic(currentIndex);