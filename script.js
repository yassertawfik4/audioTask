let prevButton = document.getElementById("prevButton");
let playButton = document.getElementById("playButton");
let pauseButton = document.getElementById("pauseButton");
let nextButton = document.getElementById("nextButton");
let audioElement = document.getElementById("audioElement");
let volumeControl = document.getElementById("volumeControl");
let progress = document.getElementById("progress");
let currentTimeEl = document.getElementById("currentTime");
let durationEl = document.getElementById("duration");
let index = 0;
let audioArray = [
  "./media/Anitek_-_Komorebi.mp3",
  "./media/Just A Little Talk With Jesus ｜ In A Vintage Factory ｜ Official Music Video ｜ Redeemed Quartet.mp3",
  "./media/Anitek_-_Komorebi.mp3",
];
audioElement.src = audioArray[index];
audioElement.volume = volumeControl.value;
// -------- FUNCTIONS --------
function playAudio() {
  audioElement.play();
}
function pauseAudio() {
  audioElement.pause();
}

function loadAudio() {
  audioElement.src = audioArray[index];
  audioElement.play();
}

// -------- EVENTS --------

prevButton.addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = audioArray.length - 1;
  }
  loadAudio();
});

nextButton.addEventListener("click", () => {
  index++;
  if (index >= audioArray.length) index = 0;
  loadAudio();
});

playButton.addEventListener("click", playAudio);
pauseButton.addEventListener("click", pauseAudio);

volumeControl.addEventListener("input", () => {
  audioElement.volume = volumeControl.value;
});

audioElement.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audioElement.duration);
});

audioElement.addEventListener("timeupdate", () => {
  progress.value = (audioElement.currentTime / audioElement.duration) * 100;
  currentTimeEl.textContent = formatTime(audioElement.currentTime);
});

progress.addEventListener("input", () => {
  audioElement.currentTime = (progress.value / 100) * audioElement.duration;
});
function formatTime(time) {
  let minutes = Math.floor(time / 60);
  let seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}
