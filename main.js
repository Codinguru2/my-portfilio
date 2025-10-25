// Simple typing animation
const typingText = document.querySelector(".typing");
const roles = ["Web Developer", "Designer", "Freelancer", "Creator"];
let index = 0;

function typeEffect() {
  typingText.textContent = roles[index];
  index = (index + 1) % roles.length;
}
setInterval(typeEffect, 2000);
typeEffect();
