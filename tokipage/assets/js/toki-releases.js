(() => {
  "use strict";
  const cards = [...document.querySelectorAll("[data-app]")];
  const status = document.getElementById("release-status");
  const button = document.getElementById("refresh");
  if (!cards.length || !status || !button) return;
  const stable = /^v?(\d+)\.(\d+)\.(\d+)$/i;
  const pro = /^pro-v(\d+)\.(\d+)\.(\d+)$/i;
  const apiRoot = "https://api.github.com/repos/ichiyotsu/";
  const cache = new Map();
  function latest(releases, kind, repo) {
    const pattern = kind === "pro" ? pro : stable;
    const result = [];
    for (const item of releases) {
      if (!item || item.draft !== false || item.prerelease !== false) continue;
      const match = pattern.exec(item.tag_name);
      if (!match) continue;
      const releaseURL = "https://github.com/ichiyotsu/" + repo + "/releases/tag/" + item.tag_name;
      const prefix = "https://github.com/ichiyotsu/" + repo + "/releases/download/" + item.tag_name + "/";
      const found = new Map();
      const assetPattern = {music:/^tokimusic[-.]/i, fonts:/^tokifonts[-.]/i, pro:/^tokifontspro[-.]/i, note:/^tokinote[-.]/i}[kind];
      for (const file of Array.isArray(item.assets) ? item.assets : []) {
        if (!file || file.state !== "uploaded" || !assetPattern.test(file.name) ||
            file.browser_download_url !== prefix + encodeURIComponent(file.name)) continue;
        const format = file.name.toLowerCase().endsWith(".apk") ? "Android APK" :
          file.name.toLowerCase().endsWith(".exe") ? "Windows EXE" : null;
        if (format && !found.has(format)) found.set(format, file.browser_download_url);
      }
      result.push({numbers: match.slice(1).map(Number), version: match.slice(1).join("."), releaseURL, files: found});
    }
    return result.sort((a,b) => b.numbers[0]-a.numbers[0] || b.numbers[1]-a.numbers[1] || b.numbers[2]-a.numbers[2])[0];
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
    card.querySelector("[data-version]").textContent = update.version;
    card.querySelector("[data-release]").href = update.releaseURL;
    const downloads = card.querySelector("[data-downloads]");
    downloads.replaceChildren();
    for (const [label, href] of update.files) {
      const link = document.createElement("a");
      link.href = href; link.className = "button filled"; link.textContent = label + " ↓";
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

