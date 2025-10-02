const timeDisplay = document.getElementById("timeId");
const toggleBtn = document.getElementById("toggleBtn");
const resetBtn = document.getElementById("resetBtn");

let running = false;

let startTime = 0;
let elapsedTime = 0;
let currentTime = 0;
let paused = true;
let intervalId;
let hrs = 0;
let mins = 0;
let secs = 0;

//  The start and pause toggle button
toggleBtn.addEventListener("click", () => {
  if (!running) {
    // Start timer
    running = true;
    paused = false;
    startTime = Date.now() - elapsedTime;
    intervalId = setInterval(timeUpdate, 1000);
    timeDisplay.textContent = `${hrs}:${mins}:${secs}`;
    toggleBtn.textContent = "Stop"; // change button label
  } else {
    // Stop (pause) timer
    running = false;
    paused = true;
    elapsedTime = Date.now() - startTime;
    clearInterval(intervalId);
    toggleBtn.textContent = "Start"; // change button label
  }
});

// Reset button functionality
resetBtn.addEventListener("click", () => {
  paused = true;
  running = false
  clearInterval(intervalId);
  startTime = 0;
  elapsedTime = 0;
  currentTime = 0;
  hrs = 0;
  mins = 0;
  secs = 0;
  timeDisplay.textContent = "00:00:00";
});

// Updater time function
function timeUpdate() {
  elapsedTime = Date.now() - startTime;
  secs = Math.floor((elapsedTime / 1000) % 60);
  mins = Math.floor((elapsedTime / (1000 * 60)) % 60);
  hrs = Math.floor((elapsedTime / (1000 * 60 * 60)) % 60);

  secs = zeroPadding(secs);
  mins = zeroPadding(mins);
  hrs = zeroPadding(hrs);

  timeDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

// Function to concat zero for unit digits
function zeroPadding(val) {
  return ("0" + val).length > 2 ? val : "0" + val;
}
