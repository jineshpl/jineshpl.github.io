document.getElementById("year").textContent = new Date().getFullYear();
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".project, .about-grid").forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});
