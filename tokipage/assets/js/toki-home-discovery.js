
(() => {
  "use strict";
  const rail = document.getElementById("discovery-rail");
  const controls = document.querySelector(".discovery-controls");
  if (!rail || !controls) return;
  const items = [...rail.querySelectorAll(".discover-slide")];
  const prev = controls.querySelector("[data-discover-prev]");
  const next = controls.querySelector("[data-discover-next]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const start = i => items[i].offsetLeft - items[0].offsetLeft;
  const current = () => {
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) return items.length - 1;
    return items.reduce((best, _, i) => Math.abs(start(i) - rail.scrollLeft) < Math.abs(start(best) - rail.scrollLeft) ? i : best, 0);
  };
  function sync() {
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  function step(delta) {
    const i = Math.max(0, Math.min(items.length - 1, current() + delta));
    rail.scrollTo({left:start(i), behavior:reduce.matches ? "instant" : "smooth"});
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  rail.addEventListener("scroll", sync, {passive:true});
  window.addEventListener("resize", sync, {passive:true});
  controls.hidden = false;
  sync();
})();
