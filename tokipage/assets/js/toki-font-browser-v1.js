(() => {
  "use strict";
  const root = document.getElementById("font-browser");
  if (!root) return;
  const get = id => document.getElementById(id);
  const form = get("font-tools"), query = get("font-query"), specimen = get("font-specimen-text");
  const script = get("font-script"), category = get("font-category"), size = get("font-size");
  const grid = get("font-results"), count = get("font-count"), reset = get("font-reset"), more = get("font-more");
  const sort = get("font-sort"), filters = get("font-filters"), toggle = get("font-filter-toggle");
  const modes = root.querySelectorAll("[data-font-mode]");
  const collator = new Intl.Collator("en", {numeric:true, sensitivity:"base"});
  function setFilters(open) {
    filters.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setFilters(filters.hidden));
  filters.addEventListener("keydown", event => {
    if (event.key === "Escape") { setFilters(false); toggle.focus(); }
  });
  for (const mode of modes) mode.addEventListener("click", () => {
    root.dataset.fontView = mode.dataset.fontMode;
    for (const button of modes) button.setAttribute("aria-pressed", String(button === mode));
  });
  const step = 12;
  const ref = "8fbdbbbb272fabd88bfb4a6f0b348dfd563d93e2";
  const raw = "https://raw.githubusercontent.com/ichiyotsu/TokiFonts/" + ref + "/Fonts/OFL/";
  const docs = "https://github.com/ichiyotsu/TokiFonts/blob/" + ref + "/Fonts/OFL/";
  const groups = {"sc":"简体中文（已核实）","cjk":"东亚字体","multiscript":"多文字字体","sans":"无衬线 / 界面","serif":"衬线 / 阅读","display":"展示 / 海报","handwriting":"手写 / 书法","mono":"等宽 / 编程"};
  const samples = [
    ["日文","風に揺れる花","ja"], ["韩文","별이 빛나는 밤","ko"], ["繁中","日光落在窗邊","zh-Hant"],
    ["阿拉伯文","أهلًا بالعالم","ar"], ["希伯来文","שלום עולם","he"], ["天城文","नमस्ते दुनिया","hi"],
    ["泰文","สวัสดีชาวโลก","th"], ["孟加拉文","হ্যালো বিশ্ব","bn"], ["泰卢固文","నమస్కారం","te"],
    ["高棉文","សួស្តីពិភពលោក","km"], ["僧伽罗文","ආයුබෝවන්","si"], ["泰米尔文","வணக்கம்","ta"],
    ["古吉拉特文","નમસ્તે","gu"], ["格鲁吉亚文","გამარჯობა","ka"], ["马拉雅拉姆文","നമസ്കാരം","ml"],
    ["越南语","Chào thế giới","vi"], ["希腊文","Γεια σου κόσμε","el"], ["西里尔","Привет, мир","ru"],
    ["emoji","☺ ★ ✿ ♥",""], ["math","∑ ∞ ≤ ×",""], ["拉丁文","The art of type","en"]
  ];
  const clean = s => s.normalize("NFKC").trim().toLowerCase();
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const linkPath = path => path.split("/").map(encodeURIComponent).join("/");
  let rows = [], matches = [], shown = 0, fetchFailed = false;
  const cards = new Map(), faces = new Map(), waiting = [];
  let active = 0;
  function loadFace(row) {
    if (faces.has(row.path)) return faces.get(row.path);
    const family = "TokiSpecimen-" + row.id;
    const promise = new FontFace(family, 'url("' + row.url + '") format("truetype")')
      .load().then(face => { document.fonts.add(face); return family; });
    faces.set(row.path, promise);
    promise.catch(() => faces.delete(row.path));
    return promise;
  }
  function drain() {
    while (active < 3 && waiting.length) {
      const {row, card, sample, placeholder} = waiting.shift();
      if (!card.isConnected) continue;
      active++;
      loadFace(row).then(family => {
        sample.style.fontFamily = '"' + family + '", sans-serif';
        placeholder.hidden = true;
        sample.hidden = false;
      }).catch(() => {
        placeholder.textContent = "";
        const retry = el("button", "", "重新加载字样");
        retry.type = "button";
        retry.addEventListener("click", () => schedule(row, card, sample, placeholder));
        placeholder.append(retry);
      }).finally(() => { active--; drain(); });
    }
  }
  function schedule(row, card, sample, placeholder) {
    placeholder.textContent = "加载字样…";
    if (typeof window.FontFace !== "function" || !document.fonts) {
      placeholder.textContent = "当前浏览器不支持网页字样预览。";
      return;
    }
    waiting.push({row, card, sample, placeholder});
    drain();
  }
  const observer = typeof window.IntersectionObserver !== "function" ? null : new IntersectionObserver(items => {
    for (const item of items) if (item.isIntersecting) {
      observer.unobserve(item.target);
      const data = cards.get(item.target);
      if (data) schedule(...data);
    }
  }, {rootMargin:"90px"});
  function applySpecimen(row, sample) {
    const text = specimen.value.trim();
    const selected = samples.find(([tag]) =>
      tag === ({ja:"日文", ko:"韩文", latin:"拉丁文", tc:"繁中"})[script.value] && row.tags.includes(tag));
    const preferred = row.section === "sc" && (!script.value || script.value === "sc")
      ? ["首批简中","日光落在窗边","zh-CN"] : selected || samples.find(([tag]) => row.tags.includes(tag));
    sample.textContent = text || preferred?.[1] || row.en;
    sample.lang = text ? "und" : preferred?.[2] || "en";
  }
  function showCard(row) {
    const card = el("article","font-result"), sample = el("p","font-sample"), placeholder = el("p","font-sample-placeholder","加载字样…");
    const file = el("a","","原版 TTF ↗"), license = el("a","","OFL 许可 ↗"), links = el("div","font-asset-links");
    card.dataset.fontId = row.id;
    sample.dir = "auto";
    sample.hidden = true;
    applySpecimen(row, sample);
    const meta = [groups[row.section], ...(row.section === "sc" ? [] : row.tags.slice(0,2))].join(" · ");
    file.href = docs + linkPath(row.path);
    license.href = docs + linkPath(row.path.slice(0,row.path.lastIndexOf("/")) + "/OFL.txt");
    for (const link of [file,license]) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    links.append(file,license);
    const header = el("header","font-result-heading");
    header.append(el("h3","",row.name),el("p","font-meta",row.name === row.en ? meta : row.en + " · " + meta),links);
    card.append(header,sample,placeholder);
    grid.append(card);
    cards.set(card,[row,card,sample,placeholder]);
    if (observer) observer.observe(card); else schedule(row,card,sample,placeholder);
  }
  function next() {
    matches.slice(shown,shown + step).forEach(showCard);
    shown = Math.min(shown + step,matches.length);
    count.textContent = matches.length + " 个字体家族 · " + shown + " 个已显示";
    more.hidden = shown >= matches.length;
  }
  function filter() {
    if (fetchFailed || !rows.length) return;
    observer?.disconnect();
    cards.clear();
    waiting.length = 0;
    grid.replaceChildren();
    const tokens = clean(query.value).split(/\s+/).filter(Boolean);
    const tag = ({ja:"日文",ko:"韩文",latin:"拉丁文",tc:"繁中"})[script.value];
    matches = rows.filter(row =>
      (!category.value || row.section === category.value)
      && (!script.value || (script.value === "sc" ? row.section === "sc" : row.tags.includes(tag)))
      && tokens.every(token => row.keywords.includes(token))
    );
    if (sort.value) matches.sort((a,b) => (sort.value === "asc" ? 1 : -1) * collator.compare(a.en,b.en));
    shown = 0;
    next();
    if (!matches.length) grid.append(el("p","font-empty","没有匹配的字体，换个名字或清除筛选试试。"));
    updateReset();
  }
  function updateReset() {
    reset.hidden = !query.value && !specimen.value && !script.value && !category.value && !sort.value && size.value === size.defaultValue;
  }
  const updateSize = () => {
    root.style.setProperty("--font-specimen-size", Number(size.value) + "px");
    get("font-size-value").textContent = size.value + " px";
    updateReset();
  };
  form.addEventListener("submit", event => { event.preventDefault(); filter(); });
  query.addEventListener("input", filter);
  script.addEventListener("change", filter);
  category.addEventListener("change", filter);
  sort.addEventListener("change", filter);
  specimen.addEventListener("input", () => { for (const [row,,sample] of cards.values()) applySpecimen(row,sample); updateReset(); });
  size.addEventListener("input", updateSize);
  more.addEventListener("click", () => {
    const firstNew = shown;
    next();
    if (more.hidden) {
      const successor = [...cards.keys()][firstNew]?.querySelector("a");
      successor?.focus();
    }
  });
  reset.addEventListener("click", () => { form.reset(); updateSize(); filter(); query.focus(); });
  fetch("/tokipage/assets/fonts/toki-ofl-catalog-v1.json")
    .then(response => { if (!response.ok) throw new Error("Font catalog unavailable"); return response.json(); })
    .then(data => {
      if (!Array.isArray(data) || !data.length) throw new Error("Empty catalog");
      rows = data.map(([name,en,section,path,tags],id) => ({
        name,en,section,path,tags,id, url:raw + linkPath(path),
        keywords:clean([name,en,path.split("/").pop(), ...tags].join(" "))
      }));
      filter();
    }).catch(() => {
      fetchFailed = true;
      count.textContent = "字体目录暂时无法加载。";
      const notice = el("p","font-empty","可以前往 ");
      const fallback = el("a","","TokiFonts 开源字体目录");
      fallback.href = "https://github.com/ichiyotsu/TokiFonts/tree/" + ref + "/Fonts/OFL";
      notice.append(fallback," 查看原版字体与许可，或刷新页面重试。");
      grid.append(notice);
    });
})();
