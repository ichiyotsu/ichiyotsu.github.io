(() => {
  "use strict";
  const header = document.querySelector(".top");
  const mast = header.closest(".top-wrap");
  const syncScroll = () => mast?.classList.toggle("is-scrolled", window.scrollY > 8);
  syncScroll();
  window.addEventListener("scroll", syncScroll, {passive:true});
  window.addEventListener("pageshow", syncScroll);
  const motion = document.getElementById("music-motion");
  if (motion) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const hero = motion.closest(".product-music");
    const syncMotion = () => { motion.hidden = reduced.matches; };
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    motion.addEventListener("click", () => {
      const paused = hero.classList.toggle("is-paused");
      motion.setAttribute("aria-pressed", String(paused));
      motion.setAttribute("aria-label", paused ? "播放背景动画" : "暂停背景动画");
    });
  }
  const menu = header?.querySelector(".app-menu");
  const switcher = menu?.querySelector("summary");
  if (!menu || !switcher) return;
  let closeTimer = 0, pinned = false;
  function cancelClose() { clearTimeout(closeTimer); }
  function close() { cancelClose(); menu.open = false; pinned = false; }
  function togglePinned() {
    cancelClose();
    if (menu.open && pinned) close();
    else { menu.open = true; pinned = true; }
  }
  switcher.addEventListener("click", event => {
    event.preventDefault();
    togglePinned();
  });
  switcher.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
      event.preventDefault();
      togglePinned();
    }
  });
  switcher.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") { cancelClose(); menu.open = true; }
  });
  menu.addEventListener("pointerenter", cancelClose);
  header.addEventListener("pointerleave", event => {
    if (pinned || event.pointerType !== "mouse" || menu.contains(document.activeElement)) return;
    closeTimer = setTimeout(close, 125);
  });
  header.addEventListener("pointerenter", cancelClose);
  document.addEventListener("pointerdown", event => {
    if (menu.open && !header.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (menu.open && !header.contains(event.target)) close();
  });
  header.addEventListener("click", event => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      close(); switcher.focus(); event.preventDefault();
    }
  });
  window.addEventListener("pageshow", close);
})();
