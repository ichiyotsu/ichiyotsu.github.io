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
    const actual = String(data.pageViews);
    const displayed = actual.padStart(3, "0");
    const padding = displayed.length - actual.length;
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < displayed.length; index++) {
      const card = document.createElement("span");
      card.className = "toki-flip-card";
      card.setAttribute("aria-hidden", "true");
      const digit = document.createElement("span");
      digit.className = index < padding ? "toki-flip-digit is-padding" : "toki-flip-digit";
      digit.style.setProperty("--flip-delay", (Math.min(index, 6) * 65) + "ms");
      digit.textContent = displayed[index];
      card.append(digit);
      fragment.append(card);
    }
    const label = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(time);
    value.setAttribute("role", "img");
    value.setAttribute("aria-label", new Intl.NumberFormat("zh-CN").format(data.pageViews) + " 次");
    value.replaceChildren(fragment);
    note.textContent = "最近 30 天 · 更新于 " + label;
    value.hidden = false;
  }
  showViews().catch(() => {});
})();