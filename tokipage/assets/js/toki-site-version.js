(() => {
  "use strict";
  // Publish site-build.json and the HTML build stamp together; bump both
  // whenever a future site deployment changes cached HTML.
  const key = "site";
  const base = "/tokipage/";
  const valid = /^\d{8}\.[1-9]\d{0,3}$/;
  const current = document.documentElement.dataset.tokiBuild;
  if (!valid.test(current || "")) return;
  const weight = build => {
    const [date, seq] = build.split(".").map(Number);
    return date * 10000 + seq;
  };
  function tagLinks(build) {
    for (const link of document.querySelectorAll("a[href]")) {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) continue;
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(base) ||
          !(/\/$|\/index\.html$/).test(url.pathname)) continue;
      url.searchParams.set(key, build);
      link.href = url.href;
    }
  }
  let checking = false;
  async function check() {
    if (checking) return;
    checking = true;
    try {
      const res = await fetch(base + "site-build.json", {cache:"no-store", signal:AbortSignal.timeout(3000)});
      if (!res.ok) return;
      const {build} = await res.json();
      if (!valid.test(build || "") || weight(build) < weight(current)) return;
      tagLinks(build);
      if (weight(build) === weight(current)) return;
      const url = new URL(location.href);
      // If Pages is still propagating, do not loop on a versioned URL.
      if (url.searchParams.get(key) === build) return;
      url.searchParams.set(key, build);
      location.replace(url.href);
    } catch {
      // A failed version check does not block rendering or navigation.
    } finally {
      checking = false;
    }
  }
  tagLinks(current);
  check();
  window.addEventListener("pageshow", event => { if (event.persisted) check(); });
})();
