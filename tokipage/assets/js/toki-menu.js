(() => {
  "use strict";
  const header = document.querySelector(".top");
  const mast = header?.closest(".top-wrap");
  const syncScroll = () => mast?.classList.toggle("is-scrolled", window.scrollY > 8);
  syncScroll();
  window.addEventListener("scroll", syncScroll, { passive: true });
  window.addEventListener("pageshow", syncScroll);
  if (!header) return;

  const menus = Array.from(header.querySelectorAll("details.app-menu"));
  let active = null;
  let pinned = false;
  let closeTimer = 0;
  const cancelClose = () => clearTimeout(closeTimer);
  function close() {
    cancelClose();
    menus.forEach(menu => { menu.open = false; });
    active = null;
    pinned = false;
  }
  function show(menu, pin) {
    close();
    active = menu;
    pinned = pin;
    menu.open = true;
  }
  for (const menu of menus) {
    const trigger = menu.querySelector("summary");
    if (!trigger) continue;
    trigger.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") {
        cancelClose();
        if (active !== menu) show(menu, false);
      }
    });
    // A native summary click also fires for Enter and Space.
    trigger.addEventListener("click", event => {
      event.preventDefault();
      if (menu.classList.contains("about-menu") && event.detail > 0
          && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        window.location.assign("/tokipage/about/");
        return;
      }
      if (active === menu && pinned) close();
      else show(menu, true);
    });
    menu.addEventListener("pointerenter", cancelClose);
  }
  header.addEventListener("pointerleave", event => {
    if (!active || pinned || event.pointerType !== "mouse" || active.contains(document.activeElement)) return;
    cancelClose();
    closeTimer = setTimeout(close, 125);
  });
  header.addEventListener("pointerenter", cancelClose);
  header.querySelectorAll("nav > a").forEach(link => {
    link.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse" && !pinned && !active?.contains(document.activeElement)) close();
    });
  });
  document.addEventListener("pointerdown", event => {
    if (active && !header.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (active && !header.contains(event.target)) close();
  });
  header.addEventListener("click", event => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) {
      const trigger = active.querySelector("summary");
      close();
      trigger?.focus();
      event.preventDefault();
    }
  });
  window.addEventListener("pageshow", close);
})();