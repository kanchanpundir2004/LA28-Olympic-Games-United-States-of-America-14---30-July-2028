// const root = document.getElementById("root");

// const head1 = document.getElementById("head1");

// const Days = document.getElementById("d");
// const Hours = document.getElementById("h");
// const Min = document.getElementById("m");
// const Sec = document.getElementById("s");

// const targetDate = new Date("2028-07-14T00:00:00");

// function Timer() {
//   // Get current date and time
//   const date = new Date();

//   // Calculate difference
//   const difference = targetDate - date;

//   // Convert milliseconds into days
//   const days = Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;

//   // Convert milliseconds into hours
//   const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);

//   // Convert milliseconds into minutes
//   const min = Math.floor((difference / (1000 * 60)) % 60);

//   // Convert milliseconds into seconds
//   const sec = Math.floor((difference / 1000) % 60);

//   // Display values
//   Days.innerText = days;

//   Hours.innerText = hours;

//   Min.innerText = min;

//   Sec.innerText = sec;
// }

// // Run immediately
// Timer();

// // Run every second
// setInterval(Timer, 1000);

const Days = document.getElementById("d");
const Hours = document.getElementById("h");
const Min = document.getElementById("m");
const Sec = document.getElementById("s");

const targetDate = new Date("2028-07-14T00:00:00");

function Timer() {
  const date = new Date();

  const difference = targetDate - date;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;

  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);

  const min = Math.floor((difference / (1000 * 60)) % 60);

  const sec = Math.floor((difference / 1000) % 60);

  Days.innerText = days;
  Hours.innerText = hours;
  Min.innerText = min;
  Sec.innerText = sec;
}

Timer();

setInterval(Timer, 1000);
