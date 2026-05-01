function submitForm(event) {
  event.preventDefault();
  alert("Thank you! Your message has been sent.");
}

const fadeElements = document.querySelectorAll(".fade");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav a");

function revealOnScroll() {
  const triggerPoint = window.innerHeight * 0.85;

  fadeElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < triggerPoint) {
      element.classList.add("show");
    }
  });
}

function setActiveNav() {
  let currentSection = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (!targetSection) {
      return;
    }

    event.preventDefault();
    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

window.addEventListener("scroll", () => {
  revealOnScroll();
  setActiveNav();
});

window.addEventListener("load", () => {
  revealOnScroll();
  setActiveNav();
});
