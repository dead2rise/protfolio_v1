const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav-links");
const blur = document.querySelector(".bottom-blur");

// Hamburger Menu Toggle
if (hamburger && nav) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
  });
}

// Apple-like blur fade
window.addEventListener("scroll", () => {
  // Only run this if the blur element exists on the current page
  if (blur) {
    const scrollBottom = window.innerHeight + window.scrollY;
    const pageHeight = document.body.offsetHeight;
    const fadeZone = 120;
    const distance = pageHeight - scrollBottom;

    if (distance < fadeZone) {
      const fade = Math.max(0, distance / fadeZone);
      blur.style.opacity = fade;
      blur.style.transform = `translateY(${(1 - fade) * 30}px)`;
    } else {
      blur.style.opacity = "1";
      blur.style.transform = "translateY(0)";
    }
  }
});