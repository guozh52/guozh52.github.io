(() => {
  const endpoint = "https://portfolio-analytics-zihan.guozh52.workers.dev/api/collect";
  const origins = ["https://zihan-guo.com", "https://www.zihan-guo.com"];
  const key = "zg.analytics.v1";
  const year = 365 * 86400000;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  const toggle = document.getElementById("analytics-toggle");
  const state = document.getElementById("analytics-state");
  const settings = document.getElementById("analytics-settings");
  const text = (en, zh) => document.documentElement.lang.startsWith("zh") ? zh : en;

  function showSettings() {
    if (!settings) return;
    settings.hidden = location.hash !== "#analytics-settings";
    if (!settings.hidden) settings.scrollIntoView({block: "nearest"});
  }
  showSettings();
  window.addEventListener("hashchange", showSettings);

  function unavailable(message) {
    if (toggle) toggle.hidden = true;
    if (state) state.textContent = message;
  }
  if (!origins.includes(location.origin)) {
    unavailable(text("Visitor tracking is off in previews.", "预览环境不记录访客。"));
    return;
  }
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1" || window.doNotTrack === "1") {
    unavailable(text("Your browser’s privacy settings disable visitor tracking.", "浏览器隐私设置已停用访客统计。"));
    return;
  }

  let storageBlocked = false;
  function storageUnavailable() {
    storageBlocked = true;
    unavailable(text("Visitor tracking is off because storage is unavailable.", "无法使用本地存储，访客统计已停用。"));
  }
  function renderPreference() {
    if (storageBlocked) return;
    try {
      const off = localStorage.getItem(key) === "off";
      if (toggle) {
        toggle.hidden = false;
        toggle.textContent = off ? text("Include this browser", "恢复统计此浏览器")
          : text("Exclude this browser", "排除此浏览器");
      }
      if (state) state.textContent = off ? text("This browser is excluded.", "已排除此浏览器。") : "";
    } catch {
      storageUnavailable();
    }
  }
  toggle?.addEventListener("click", () => {
    try {
      if (localStorage.getItem(key) === "off") localStorage.removeItem(key);
      else localStorage.setItem(key, "off"); // Also discard the visitor ID.
      renderPreference();
    } catch {
      storageUnavailable();
    }
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) renderPreference();
  });
  renderPreference();
  if (location.hash === "#analytics-settings") return;

  // Keep aggregate reporting separate, but respect the same browser exclusion on page load.
  const token = document.currentScript?.dataset?.beaconToken;
  if (token) {
    try {
      if (localStorage.getItem(key) !== "off") {
        const beacon = document.createElement("script");
        beacon.dataset.cfBeacon = JSON.stringify({token});
        beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
        document.head.append(beacon);
      }
    } catch { /* No storage, no analytics. */ }
  }

  // Never collect a full referring URL or accept arbitrary campaign values.
  const channels = ["cv_en", "cv_zh", "wechat", "email", "linkedin", "github", "scholar", "x", "youtube", "slack", "chatgpt"];
  const tag = (new URLSearchParams(location.search).get("utm_source") || "").toLowerCase();
  let source = channels.includes(tag) ? tag : tag === "chatgpt.com" ? "chatgpt" : "";
  let host = "";
  if (document.referrer) {
    try {
      const ref = new URL(document.referrer);
      if (origins.includes(ref.origin)) source = ""; // Language switches can carry the original query.
      else if (/^https?:$/.test(ref.protocol) && ref.hostname.length <= 253 &&
               /^(?:[a-z0-9-]{1,63}\.)+[a-z]{2,63}$/.test(ref.hostname)) host = ref.hostname;
    } catch { /* No usable referrer. */ }
  }

  function send(kind, target = "") {
    if (storageBlocked) return;
    let id;
    try {
      const value = localStorage.getItem(key);
      if (value === "off") return;
      const [saved, expiry] = (value || "").split("|");
      const now = Date.now();
      if (uuid.test(saved) && expiry > now && expiry <= now + year) id = saved;
      else {
        id = crypto.randomUUID();
        localStorage.setItem(key, id + "|" + (now + year));
      }
    } catch {
      storageUnavailable();
      return;
    }
    fetch(endpoint, {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
      headers: {"Content-Type": "text/plain"},
      body: JSON.stringify({id, kind, target, source, host})
    }).catch(() => {});
  }
  send("view");

  // The same links appear in the list, preview, and project dialog, in both languages.
  const links = new Map([
    ["https://proceedings.mlr.press/v306/wang26dk.html", ["paper", "eco-moe"]],
    ["https://doi.org/10.1007/s10514-025-10212-9", ["paper", "geotact"]]
  ]);
  const works = typeof projectById === "undefined" ? new Map() : projectById;
  for (const work of works.values()) {
    const video = work.youtubeCover && "https://www.youtube.com/watch?v=" + work.youtubeCover;
    for (const [url, kind] of [[work.paper, "paper"], [work.preprint, "paper"], [work.website, "project"],
                               [work.videoUrl, "video"], [work.demo, "video"], [video, "video"]]) {
      if (url) links.set(url, [kind, work.id]);
    }
  }
  function trackClick(event) {
    const link = event.target.closest("a[href]");
    if (link) {
      const cv = link.origin === location.origin &&
        /^\/assets\/CV\/(?:Zihan-Guo-CV(-ZH)?(?:-v\d+)?|ziahnguocv-(en|zn))\.pdf$/i.exec(link.pathname);
      if (cv) send("cv", cv[1] || cv[2]?.toLowerCase() === "zn" ? "zh" : "en");
      else if (links.has(link.href)) send(...links.get(link.href));
    } else if (event.type === "click") {
      const slug = event.target.closest("button[data-project]")?.dataset.project;
      if (works.has(slug)) send(works.get(slug).video ? "video" : "project", slug);
    }
  }
  document.addEventListener("click", trackClick, true);
  document.addEventListener("auxclick", event => { if (event.button === 1) trackClick(event); }, true);

  // Count actual preview openings rather than every pointer movement over a row.
  const panel = document.getElementById("work-preview");
  if (panel) new MutationObserver(() => {
    const slug = panel.querySelector("button[data-project]")?.dataset.project;
    if (!panel.hidden && works.has(slug)) send("preview", slug);
  }).observe(panel, {childList: true});
})();
