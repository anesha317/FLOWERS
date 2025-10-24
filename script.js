document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  
  // Первая секция видна сразу
  if (sections.length) sections[0].classList.add("visible");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Скрываем предыдущие секции
          sections.forEach(sec => {
            if (sec !== entry.target) sec.classList.remove("visible");
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(section => observer.observe(section));
});
