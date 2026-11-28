// Scroll reveal for the homepage guides section (staggered cards).
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".guides-section");
  if (!section) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  const items = [
    section.querySelector(".guides-section__header"),
    ...section.querySelectorAll(".guide-card")
  ].filter(Boolean);

  section.classList.add("guides-section--animate");

  const reveal = (el, index) => {
    el.classList.add("is-revealing");
    el.style.transitionDelay = `${index * 110}ms`;
    // double rAF so the hidden state is painted before transitioning
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-visible")));
    // drop the stagger delay afterwards so hover feels instant
    setTimeout(() => { el.style.transitionDelay = ""; }, 1200 + index * 110);
  };

  const observer = new IntersectionObserver((entries) => {
    const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    entering.forEach((el, i) => {
      observer.unobserve(el);
      reveal(el, i);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  items.forEach((el) => observer.observe(el));
});
