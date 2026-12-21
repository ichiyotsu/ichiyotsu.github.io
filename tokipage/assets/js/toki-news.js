(() => {
  "use strict";
  const controls = document.querySelector("[data-news-controls]");
  const grid = document.querySelector("[data-news-entries]");
  const results = document.querySelector("[data-news-results]");
  if (!controls || !grid || !results) return;
  const filters = Array.from(controls.querySelectorAll("button[data-news-filter]"));
  const layouts = Array.from(controls.querySelectorAll("button[data-news-view]"));
  const entries = Array.from(grid.querySelectorAll("[data-news-status]"));
  const press = (buttons, active) => {
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button === active)));
  };
  for (const button of filters) {
    button.addEventListener("click", () => {
      const filter = button.dataset.newsFilter;
      press(filters, button);
      let visible = 0;
      for (const entry of entries) {
        entry.hidden = filter !== "all" && filter !== entry.dataset.newsStatus;
        if (!entry.hidden) visible++;
      }
      results.textContent = "显示 " + visible + " 条公告";
    });
  }
  for (const button of layouts) {
    button.addEventListener("click", () => {
      const layout = button.dataset.newsView;
      if (layout !== "grid" && layout !== "list") return;
      grid.dataset.layout = layout;
      press(layouts, button);
    });
  }
  controls.hidden = false;
})();