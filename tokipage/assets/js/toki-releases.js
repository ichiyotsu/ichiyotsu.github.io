(() => {
  "use strict";
  const cards = [...document.querySelectorAll("[data-app]")];
  const status = document.getElementById("release-status");
  const button = document.getElementById("refresh");
  if (!cards.length || !status || !button) return;
  const stable = /^v?(\d+)\.(\d+)\.(\d+)$/i;
  const beta = /^v?(\d+)\.(\d+)\.(\d+)-beta(?:[.-]?(\d+))?$/i;
  const apiRoot = "https://api.github.com/repos/ichiyotsu/";
  const cache = new Map();
  function matchesRepositoryPath(href, repo, tag, filename) {
    // GitHub repository names are case-insensitive; tags and filenames are not.
    try {
      const url = new URL(href);
      const parts = url.pathname.split("/");
      return url.origin === "https://github.com" && !url.username && !url.password &&
        !url.search && !url.hash && parts.length === 7 &&
        parts[1] === "ichiyotsu" && parts[2].toLowerCase() === repo.toLowerCase() &&
        parts[3] === "releases" && parts[4] === "download" && parts[5] === tag &&
        parts[6] === encodeURIComponent(filename);
    } catch { return false; }
  }
  const compareBase = (a,b) => a[0]-b[0] || a[1]-b[1] || a[2]-b[2];
  const isPublished = item => item?.draft === false && typeof item.tag_name === "string";
  function latestBeta(releases) {
    const publishedStable = releases
      .filter(item => isPublished(item) && item.prerelease === false)
      .map(item => stable.exec(item.tag_name))
      .filter(Boolean)
      .map(match => match.slice(1).map(Number));
    const available = [];
    for (const item of releases) {
      if (!isPublished(item)) continue;
      const match = beta.exec(item.tag_name);
      const time = Date.parse(item.published_at);
      if (!match || !Number.isFinite(time)) continue;
      const base = match.slice(1,4).map(Number);
      // A patch on an older stable line does not retire a newer beta.
      if (publishedStable.some(numbers => compareBase(numbers,base) >= 0)) continue;
      available.push({tag:item.tag_name,time,base,serial:Number(match[4] || 0)});
    }
    return available.sort((a,b) => b.time-a.time || compareBase(b.base,a.base) || b.serial-a.serial)[0];
  }
  function applyBeta(card, releases) {
    const strip = card.classList.contains("product-hero") && card.closest("main").querySelector("[data-beta-strip]");
    if (!strip) return;
    const update = latestBeta(releases);
    strip.hidden = !update;
    if (!update) return;
    strip.querySelector("[data-beta-version]").textContent = update.tag.replace(/^v/i, "");
    strip.querySelector("[data-beta-link]").href = "https://github.com/ichiyotsu/" + card.dataset.repo + "/releases/tag/" + update.tag;
  }
  function latest(releases, kind, repo) {
    const result = [];
    for (const item of releases) {
      if (!item || item.draft !== false || item.prerelease !== false) continue;
      const match = stable.exec(item.tag_name);
      if (!match) continue;
      const releaseURL = "https://github.com/ichiyotsu/" + repo + "/releases/tag/" + item.tag_name;
      const prefix = "https://github.com/ichiyotsu/" + repo + "/releases/download/" + item.tag_name + "/";
      const found = new Map();
      const assetPattern = {music:/^tokimusic[-.]/i, fonts:/^tokifonts[-.]/i, note:/^tokinote[-.]/i}[kind];
      for (const file of Array.isArray(item.assets) ? item.assets : []) {
        if (!file || file.state !== "uploaded" || !assetPattern.test(file.name) ||
            typeof file.browser_download_url !== "string" ||
            (file.browser_download_url !== prefix + encodeURIComponent(file.name) &&
             !matchesRepositoryPath(file.browser_download_url, repo, item.tag_name, file.name))) continue;
        const format = file.name.toLowerCase().endsWith(".apk") ? "Android APK" :
          file.name.toLowerCase().endsWith(".exe") ? "Windows EXE" : null;
        if (format && !found.has(format)) found.set(format, file.browser_download_url);
      }
      if (!found.size) continue;
      result.push({numbers: match.slice(1).map(Number), version: match.slice(1).join("."), releaseURL, files: found});
    }
    return result.sort((a,b) => compareBase(b.numbers,a.numbers))[0];
  }
  async function fetchRepo(repo, force) {
    const known = cache.get(repo);
    if (!force && known && Date.now() - known.time < 5*60*1000) return known.rows;
    const response = await fetch(apiRoot + repo + "/releases?per_page=100", {
      cache: "no-cache", headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error("Release API unavailable");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Invalid release data");
    cache.set(repo, { rows, time: Date.now() });
    return rows;
  }
  function apply(card, update) {
    const version = card.querySelector("[data-version]");
    const release = card.querySelector("[data-release]");
    if (version) version.textContent = update.version;
    if (release) release.href = update.releaseURL;
    const downloads = card.querySelector("[data-downloads]");
    if (!update.files.size) return;
    downloads.replaceChildren();
    for (const [label, href] of update.files) {
      const link = document.createElement("a");
      link.href = href;
      link.className = "button filled";
      const android = label === "Android APK";
      const supportedOS = android ? card.dataset.androidLabel : card.dataset.windowsLabel;
      const showVersion = card.hasAttribute(android ? "data-android-version" : "data-windows-version");
      if (showVersion && supportedOS) link.title = "支持 " + supportedOS;
      const platformLabel = showVersion ? (android ? "Android " : "Windows ") + update.version : supportedOS;
      if (platformLabel) {
        const arrow = document.createElement("span");
        arrow.className = "inter-diagonal";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↑";
        link.append(platformLabel + " ", arrow);
      } else {
        if (downloads.closest(".primary-only")) {
          const arrow = document.createElement("span");
          arrow.className = "inter-diagonal";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "↑";
          link.append((label === "Android APK" ? "下载 Android 版 " : "下载 Windows 版 "), arrow);
        } else {
          link.textContent = label + " ↓";
        }
      }
      downloads.append(link);
    }
  }
  async function refresh(force = false) {
    if (button.disabled) return;
    button.disabled = true;
    const repos = [...new Set(cards.map(c => c.dataset.repo))];
    const responses = await Promise.allSettled(repos.map(r => fetchRepo(r, force)));
    let verified = 0;
    for (const card of cards) {
      const data = responses[repos.indexOf(card.dataset.repo)];
      if (data.status !== "fulfilled") continue;
      applyBeta(card, data.value);
      const update = latest(data.value, card.dataset.app, card.dataset.repo);
      if (!update) continue;
      apply(card, update); verified++;
    }
    if (verified === cards.length) status.textContent = "已从 GitHub 核对最新正式版。";
    else if (verified) status.textContent = "部分版本暂未查到，保留已核对的信息。";
    else status.textContent = "暂时无法查询 GitHub，显示上次核对的版本。";
    button.disabled = false;
  }
  button.hidden = false;
  button.addEventListener("click", () => refresh(true));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
  setInterval(() => { if (!document.hidden) refresh(); }, 5*60*1000);
  refresh();
})();
