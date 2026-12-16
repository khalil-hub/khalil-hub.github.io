const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
if (motionAllowed.matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".routes a, .story, .community section, .mext-options-grid article, .detail-content section")
    .forEach(element => {
      if (element.getBoundingClientRect().top >= window.innerHeight) reveal.observe(element);
    });
}
