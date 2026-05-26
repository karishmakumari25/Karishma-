// DOM se hands ko select kiya
let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let second = document.getElementById("second");

function runClock(){

  // Current Time
  let time = new Date();

  let hr = time.getHours();
  let min = time.getMinutes();
  let sec = time.getSeconds();

  // Degree calculate
  let hrRotation = 30 * hr + min / 2;
  let minRotation = 6 * min;
  let secRotation = 6 * sec;

  // Rotate hands
  hour.style.transform =
  `translateX(-50%) rotate(${hrRotation}deg)`;

  minute.style.transform =
  `translateX(-50%) rotate(${minRotation}deg)`;

  second.style.transform =
  `translateX(-50%) rotate(${secRotation}deg)`;
}

// Har second update
setInterval(runClock,1000);

// Start me bhi chale
runClock();