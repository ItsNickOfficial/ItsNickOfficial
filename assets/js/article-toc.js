// Article helpers: highlights the current section in the table of contents
// and drives the reading progress bar.
document.addEventListener("DOMContentLoaded", () => {
  const links = Array.from(document.querySelectorAll(".reading-toc a[href^='#']"));
  const sections = new Map(); // section element -> [links]
  links.forEach((link) => {
    const section = document.getElementById(link.getAttribute("href").slice(1));
    if (!section) return;
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section).push(link);
  });

  const setActive = (section) => {
    links.forEach((link) => {
      const isActive = !!section && sections.get(section).includes(link);
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  if (sections.size && "IntersectionObserver" in window) {
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      const first = Array.from(sections.keys()).find((s) => visible.has(s));
      if (first) setActive(first);
    }, { rootMargin: "-110px 0px -55% 0px", threshold: 0 });
    sections.forEach((_, section) => observer.observe(section));
    setActive(sections.keys().next().value);
  }

  // Reading progress bar
  const progress = document.querySelector(".reading-progress");
  const article = document.querySelector(".reading-article");
  if (progress && article) {
    let ticking = false;
    const update = () => {
      const rect = article.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight * 0.6, 1);
      const done = Math.min(Math.max(-rect.top + 100, 0), total);
      progress.style.setProperty("--read-progress", (done / total).toFixed(4));
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Close the mobile TOC after choosing a section
  const mobileToc = document.querySelector(".reading-toc-mobile");
  if (mobileToc) {
    mobileToc.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => mobileToc.removeAttribute("open")));
  }
});
