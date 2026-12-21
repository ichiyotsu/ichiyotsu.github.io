(() => {
  const value = document.querySelector("[data-tokipage-views]");
  const note = document.querySelector("[data-tokipage-views-note]");
  if (!value || !note) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const formatTime = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const formatNumber = new Intl.NumberFormat("zh-CN");
  let slots = [];
  let inFlight = false;
  function makeDigit(char, padded) {
    const digit = document.createElement("span");
    digit.className = padded ? "toki-digit is-padding" : "toki-digit";
    digit.textContent = char;
    return digit;
  }
  function newSlot(padded) {
    const slot = document.createElement("span");
    slot.className = "toki-digit-slot";
    slot.setAttribute("aria-hidden", "true");
    const digit = makeDigit("0", padded);
    slot.append(digit);
    return { slot, digit };
  }
  function render(pageViews) {
    const actual = String(pageViews);
    const displayed = actual.padStart(3, "0");
    const padding = displayed.length - actual.length;
    while (slots.length > displayed.length) slots.shift().slot.remove();
    while (slots.length < displayed.length) {
      const slot = newSlot(true);
      value.prepend(slot.slot);
      slots.unshift(slot);
    }
    for (let index = 0; index < displayed.length; index++) {
      const state = slots[index];
      const previous = state.digit;
      const padded = index < padding;
      if (previous.textContent === displayed[index]) {
        previous.classList.toggle("is-padding", padded);
        continue;
      }
      const next = makeDigit(displayed[index], padded);
      state.digit = next;
      if (reduced.matches) {
        state.slot.replaceChildren(next);
        continue;
      }
      const outgoing = makeDigit(previous.textContent, previous.classList.contains("is-padding"));
      outgoing.classList.add("is-leaving");
      next.classList.add("is-entering");
      state.slot.replaceChildren(outgoing, next);
      const settle = () => { outgoing.remove(); next.classList.remove("is-entering"); };
      next.addEventListener("animationend", settle, { once: true });
      window.setTimeout(settle, 700);
    }
    value.setAttribute("role", "img");
    value.setAttribute("aria-label", formatNumber.format(pageViews) + " 次");
    value.hidden = false;
  }
  async function refresh() {
    if (inFlight) return;
    inFlight = true;
    try {
      const response = await fetch("/tokipage/assets/data/public-pageviews.json", { cache: "no-cache" });
      if (!response.ok) return;
      const data = await response.json();
      const time = new Date(data.asOf);
      if (data.days !== 30 || !Number.isSafeInteger(data.pageViews) || data.pageViews < 0 || !Number.isFinite(time.valueOf())) return;
      render(data.pageViews);
      note.textContent = "最近 30 天 · 更新于 " + formatTime.format(time);
    } catch (_) {
      // Preserve the most recent verified value if loading fails.
    } finally {
      inFlight = false;
    }
  }
  refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  window.setInterval(() => { if (!document.hidden) refresh(); }, 300000);
})();