(() => {
  "use strict";
  const key = "site";
  const valid = /^\d{8}\.[1-9]\d{0,3}$/;
  const current = document.documentElement.dataset.tokiBuild;
  if (!valid.test(current || "")) return;
  const weight = build => {
    const [date, seq] = build.split(".").map(Number);
    return date * 10000 + seq;
  };
  const base = new URL(document.currentScript.src, location.href);
  const manifest = new URL("../../site-build.json", base);
  function clean(url) {
    if (!valid.test(url.searchParams.get(key) || "")) return;
    url.searchParams.delete(key);
    history.replaceState(history.state, "", url.href);
  }
  const entered = new URL(location.href);
  // Remember a cache-busting attempt even after cleaning the address bar.
  let attempted = entered.searchParams.get(key);
  clean(entered);
  let checking = false;
  async function check() {
    if (checking) return;
    checking = true;
    try {
      const probe = new URL(manifest);
      probe.searchParams.set("check", String(Math.floor(Date.now() / 60000)));
      const res = await fetch(probe.href, {cache:"no-store", signal:AbortSignal.timeout(3000)});
      if (!res.ok) return;
      const {build} = await res.json();
      if (!valid.test(build || "") || weight(build) <= weight(current) || attempted === build) return;
      attempted = build;
      const url = new URL(location.href);
      url.searchParams.set(key, build);
      location.replace(url.href);
    } catch {
      // Network failures never block page use.
    } finally {
      checking = false;
    }
  }
  check();
  window.addEventListener("pageshow", event => { if (event.persisted) check(); });
})();
