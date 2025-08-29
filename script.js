// Background slideshow
const backgrounds = [
  "images/IMG-1.jpg",
  "images/IMG-2.jpg",
  "images/IMG-3.jpg"
];

let index = 0;
let current = 0;
const slides = [
  document.getElementById("bg1"),
  document.getElementById("bg2")
];

// Function to change background with fade
function changeBackground() {
  current = (current + 1) % 2;
  index = (index + 1) % backgrounds.length;

  const nextSlide = slides[current];
  nextSlide.style.backgroundImage = `url(${backgrounds[index]})`;

  // Set active class for fade effect
  slides[0].classList.toggle("active", current === 0);
  slides[1].classList.toggle("active", current === 1);
}

// Initial load
slides[0].style.backgroundImage = `url(${backgrounds[0]})`;
slides[0].classList.add("active");

// Change every 6 seconds
setInterval(changeBackground, 6000);
