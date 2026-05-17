window.addEventListener("DOMContentLoaded", () => {

  const texts = document.querySelectorAll(".heart text");
  const heartGlow = document.querySelector(".heart-glow");

  // =========================
  // TEXT ANIMATION
  // =========================
  texts.forEach((el) => {
    const delay = Math.random() * 3000;
    const baseOpacity = 0.4 + Math.random() * 0.6;

    setTimeout(() => {
      el.style.transition = "opacity 1.5s ease, transform 1.5s ease";
      el.style.opacity = baseOpacity;
      el.style.transform = "translateY(0)";
    }, delay);
  });

  // =========================
  // GLOW ANIMATION
  // =========================
  setTimeout(() => {
    if (!heartGlow) return;

    heartGlow.classList.add("show");

    setTimeout(() => {
      heartGlow.classList.add("active");
    }, 2200);

  }, 500);

});


const bg = document.querySelector(".bg-float");

function spawnText() {
  const el = document.createElement("div");
  el.className = "float-text";
  el.textContent = "i love you";

  el.style.left = Math.random() * 100 + "vw";
  el.style.top = "100vh";

  const duration = 4000 + Math.random() * 4000;
  el.style.animationDuration = duration + "ms";

  const size = 10 + Math.random() * 20;
  el.style.fontSize = size + "px";

  bg.appendChild(el);

  setTimeout(() => el.remove(), duration);
}

setInterval(spawnText, 250);