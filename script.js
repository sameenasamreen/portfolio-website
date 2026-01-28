function openLightbox(card) {
  const imgSrc = card.querySelector("img").src;
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = imgSrc;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
function openLightbox(card) {
  const imgSrc = card.querySelector("img").src;
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = imgSrc;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Animate skills when visible
const bars = document.querySelectorAll(".progress-bar");

window.addEventListener("scroll", () => {
  const skillsSection = document.getElementById("skills");
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight - 100;

  if (sectionTop < triggerPoint) {
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute("data-width");
    });
  }
});
