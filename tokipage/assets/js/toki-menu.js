(() => {
  "use strict";
  const header = document.querySelector(".top");
  const menu = header?.querySelector(".app-menu");
  const switcher = menu?.querySelector("summary");
  if (!menu || !switcher) return;
  let closeTimer = 0;
  function cancelClose() { clearTimeout(closeTimer); }
  function close() { cancelClose(); menu.open = false; }
  switcher.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") { cancelClose(); menu.open = true; }
  });
  switcher.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
      event.preventDefault();
      cancelClose();
      menu.open = !menu.open;
    }
  });
  menu.addEventListener("pointerenter", cancelClose);
  header.addEventListener("pointerleave", event => {
    if (event.pointerType !== "mouse" || menu.contains(document.activeElement)) return;
    closeTimer = setTimeout(close, 125);
  });
  header.addEventListener("pointerenter", cancelClose);
  document.addEventListener("pointerdown", event => {
    if (menu.open && !header.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (menu.open && !header.contains(event.target)) close();
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      close();
      switcher.focus();
      event.preventDefault();
    }
  });
  window.addEventListener("pageshow", close);
})();

