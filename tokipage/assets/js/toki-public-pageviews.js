(() => {
  const value = document.querySelector("[data-tokipage-views]");
  const note = document.querySelector("[data-tokipage-views-note]");
  if (!value || !note) return;
  async function showViews() {
    const response = await fetch("/tokipage/assets/data/public-pageviews.json", { cache: "no-cache" });
    if (!response.ok) return;
    const data = await response.json();
    const time = new Date(data.asOf);
    if (data.days !== 30 || !Number.isSafeInteger(data.pageViews) || data.pageViews < 0 || !Number.isFinite(time.valueOf())) return;
    const label = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(time);
    value.textContent = new Intl.NumberFormat("zh-CN").format(data.pageViews);
    note.textContent = "最近 30 天浏览次数 · 更新于 " + label;
    value.hidden = false;
  }
  showViews().catch(() => {});
})();