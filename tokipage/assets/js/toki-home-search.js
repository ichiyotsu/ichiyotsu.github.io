
(() => {
  "use strict";
  const form = document.querySelector(".toki-search");
  if (!form) return;
  const input = form.querySelector("input");
  const panel = form.querySelector(".toki-search-panel");
  const list = form.querySelector(".toki-search-results");
  const empty = form.querySelector(".toki-search-empty");
  const clear = form.querySelector(".toki-search-clear");
  const shortcut = form.querySelector(".toki-search-shortcut");
  const status = form.querySelector("#toki-search-status");
  const products = [
    {key:"tokimusic", name:"TokiMusic", description:"播放器、逐字歌词与音乐回忆", keywords:"音乐 歌词 播放 播放器 罗马音 歌单 音源 媒体库 音乐回忆 新歌 music lyrics player romanization playlist artist album library memories 安卓 android"},
    {key:"tokifonts", name:"TokiFonts", description:"字体搜索、预览与下载", keywords:"字体 字形 字体库 简中 中文 开源 字体预览 字体下载 更换 ttf fonts typeface specimen preview font download family 安卓 android"},
    {key:"tokichat", name:"TokiChat", description:"多模型 AI 对话，即将推出", keywords:"聊天 对话 AI 模型 助手 GPT Gemini Claude DeepSeek Hibiscus chat assistant conversation model upcoming"},
    {key:"tokinote", name:"TokiNote", description:"笔记、相册与专注计时", keywords:"笔记 日记 专注 相册 计时 文档 PDF Word 番茄钟 统计 分组 notes journal photo album focus timer documents 安卓 android windows"}
  ];
  const normalize = value => value.normalize("NFKC").toLocaleLowerCase().trim();
  const href = entry => {
    const url = new URL("/tokipage/software/" + entry.key + "/", location.origin);
    return url.href;
  };
  const links = () => [...list.querySelectorAll("a")];
  function hide() {
    panel.hidden = true;
    status.textContent = "";
  }
  function render() {
    const query = normalize(input.value);
    clear.hidden = input.value.length === 0;
    shortcut.hidden = !clear.hidden;
    if (!query) {
      list.replaceChildren();
      hide();
      return;
    }
    const words = query.split(/\s+/);
    const matching = products.map(entry => {
      const name = normalize(entry.name);
      const text = normalize(entry.name + " " + entry.key + " " + entry.description + " " + entry.keywords + " 软件 应用 下载 版本 更新");
      return {entry, score:words.every(word => text.includes(word)) ?
        (name === query ? 3 : name.startsWith(query) ? 2 : 1) : 0};
    }).filter(item => item.score).sort((a,b) => b.score - a.score);
    list.replaceChildren(...matching.map(({entry}) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = href(entry);
      const img = document.createElement("img");
      img.src = "/tokipage/assets/icons/" + entry.key + "-launcher.svg";
      img.alt = "";
      img.width = img.height = 36;
      const copy = document.createElement("span");
      const name = document.createElement("strong");
      name.textContent = entry.name;
      const desc = document.createElement("small");
      desc.textContent = entry.description;
      copy.append(name, desc);
      const arrow = document.createElement("span");
      arrow.className = "inter-diagonal";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↑";
      link.append(img, copy, arrow);
      li.append(link);
      return li;
    }));
    empty.hidden = matching.length > 0;
    panel.hidden = false;
    status.textContent = matching.length ? matching.length + " 个结果" : "未找到相关内容";
  }
  let composing = false;
  input.addEventListener("compositionstart", () => { composing = true; });
  input.addEventListener("compositionend", () => { composing = false; render(); });
  input.addEventListener("input", () => { if (!composing) render(); });
  input.addEventListener("focus", render);
  clear.addEventListener("click", () => { input.value = ""; input.focus(); render(); });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (composing) return;
    if (panel.hidden) render();
    const first = links()[0];
    if (first) location.assign(first.href);
  });
  form.addEventListener("keydown", event => {
    if (composing || event.isComposing) return;
    if (event.key === "Escape") {
      if (!panel.hidden) { event.preventDefault(); event.stopPropagation(); input.focus(); hide(); }
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (panel.hidden) render();
    const rows = links();
    if (!rows.length) return;
    event.preventDefault();
    const index = rows.indexOf(document.activeElement);
    if (event.key === "ArrowUp" && index === 0) { input.focus(); return; }
    const next = event.key === "ArrowDown" ? Math.min(index + 1, rows.length - 1) :
      index < 0 ? rows.length - 1 : index - 1;
    rows[next].focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
        event.target?.closest?.("input,textarea,select,[contenteditable],summary") ||
        document.querySelector(".app-menu[open]")) return;
    event.preventDefault();
    input.focus();
  });
  document.addEventListener("pointerdown", event => { if (!form.contains(event.target)) hide(); });
})();
