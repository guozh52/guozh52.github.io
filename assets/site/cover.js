const coverHero = document.querySelector(".cover-hero");
const coverSocials = [
  ["Google Scholar", googleScholar,
    '<path d="m2 9 10-5 10 5-10 5-10-5Z M6 11v5c3 3 9 3 12 0v-5 M21 10v6"/>'],
  ["YouTube", "https://www.youtube.com/@zihanguo8142",
    '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 6 3-6 3Z" fill="currentColor" stroke="none"/>'],
  ["LinkedIn", "https://www.linkedin.com/in/zihan-guo-b9245824a",
    '<path fill="currentColor" stroke="none" d="M4 8h3.5v12H4zM5.75 2.6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 8h3.4v1.7A4.4 4.4 0 0 1 17.3 7.7c3.8 0 4.7 2.4 4.7 5.6V20h-3.6v-6.1c0-1.5 0-3.4-2.1-3.4-2.2 0-2.7 1.6-2.7 3.3V20H10Z"/>'],
  ["X", "https://x.com/GuoZihan77635",
    '<path d="M4 3h4l12 18h-4L4 3ZM20 3l-6.75 7.8M4 21l6.75-7.8"/>'],
  ["Email", "mailto:zihanguo2029@u.northwestern.edu",
    '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m4 7 8 6 8-6"/>'],
  ["GitHub", github,
    '<path fill="currentColor" stroke="none" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54l-.02-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.4-1.22.72-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.24 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.15 5.55.41.35.77 1.03.77 2.08l-.01 3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/>'],
  ["CV (PDF)", chinese ? "assets/CV/Zihan-Guo-CV-ZH-v13.pdf?v=054d555d8f" : "assets/CV/Zihan-Guo-CV.pdf?v=aee42b5add",
    '<text x="12" y="17" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="currentColor" stroke="none">CV</text>'],
];
const languageUrl = new URL(location.href);
if (chinese) languageUrl.searchParams.delete("lang");
else languageUrl.searchParams.set("lang", "zh");
const switcher = document.createElement("a");
switcher.className = "language-switch";
switcher.href = languageUrl.href;
switcher.lang = switcher.hreflang = chinese ? "en" : "zh-CN";
switcher.textContent = chinese ? "English" : "中文";
document.querySelector(".skip-link").textContent = label("Skip to publications");
coverHero.setAttribute("aria-label", label("Introduction"));
if (chinese) {
  document.title = "郭子涵 Zihan Guo · 个人主页";
  document.querySelector('meta[name="description"]').content = "郭子涵在 Northwestern University 研究 AI 辅助机器人设计与灵巧手的结构和控制协同设计。";
}
coverHero.querySelector(".cover-content").innerHTML = `
  <div class="cover-identity">${profilePhoto}<h1>Zihan Guo <span lang="zh-Hans">郭子涵</span></h1></div>
  <div class="bio-copy">${bio}</div>
  <nav class="cover-socials" aria-label="${label("Profiles and contact")}">
    ${coverSocials.map(([name, url, icon]) => `<a href="${url}" aria-label="${label(name)}" title="${label(name)}">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor"
        stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></a>`).join("")}
  </nav>
  <div class="cover-controls"><a class="cover-scroll" href="#publications" aria-label="${label("Scroll to explore publications")}">${label("Scroll to explore")}<span aria-hidden="true">↓</span></a></div>`;
coverHero.querySelector(".cover-controls").append(switcher);

const coverPlaylist = [
  "rotation-2finger-multi-object.mp4",
  "rotation-4finger-multi-object.mp4",
  "pick-multi-object.mp4",
  "blueprints-walking.mp4",
];
const fadeSeconds = 0.5;
let [currentFilm, nextFilm] = coverHero.querySelectorAll(".cover-film");
let clipIndex = Math.floor(Math.random() * coverPlaylist.length);
let heroVisible = false;
let transitioning = false;
let animationFrame = 0;
currentFilm.classList.add("is-current");

function loadClip(player, index) {
  player.preload = "auto";
  player.src = "assets/homepage/" + coverPlaylist[index];
}

// Watch the player expected to be moving, including the incoming one during a fade.
let watchedFilm;
let lastTime;
let lastProgress;
let retryDelay;
let lastPlayAttempt;

function keepPlaying(player) {
  const now = performance.now();
  if (watchedFilm !== player || lastTime !== player.currentTime) {
    watchedFilm = player;
    lastTime = player.currentTime;
    lastProgress = now;
    retryDelay = 12000;
    lastPlayAttempt = -Infinity;
  }
  if (now - lastProgress >= retryDelay) {
    player.load();
    lastTime = player.currentTime;
    lastProgress = now;
    retryDelay = Math.min(retryDelay * 2, 60000);
    lastPlayAttempt = -Infinity;
  }
  if (player.paused && now - lastPlayAttempt >= 1500) {
    lastPlayAttempt = now;
    player.play().catch(() => {}); // A later tick retries interrupted play requests.
  }
}

let firstClipReady = false;
function releaseOtherVideos() {
  if (firstClipReady) return;
  firstClipReady = true;
  document.dispatchEvent(new Event("study-videos-ready"));
}
currentFilm.addEventListener("canplaythrough", releaseOtherVideos, {once: true});
currentFilm.addEventListener("error", releaseOtherVideos, {once: true});

function advanceCover() {
  // Some browsers buffer in short ranges and never signal canplaythrough.
  if (currentFilm.duration - currentFilm.currentTime <= 2) releaseOtherVideos();
  // Use the incoming playback clock so a stalled or paused decoder also pauses the fade.
  if (currentFilm.readyState >= 2 && currentFilm.currentTime > 0) {
    currentFilm.style.opacity = Math.min(1, currentFilm.currentTime / fadeSeconds);
    if (firstClipReady && !nextFilm.hasAttribute("src")) {
      loadClip(nextFilm, (clipIndex + 1) % coverPlaylist.length);
    }
  }
  if (!transitioning && nextFilm.hasAttribute("src") &&
      (currentFilm.ended || currentFilm.duration - currentFilm.currentTime <= fadeSeconds)) {
    transitioning = true;
  }
  keepPlaying(transitioning ? nextFilm : currentFilm);
  if (transitioning && nextFilm.readyState >= 2 && nextFilm.currentTime > 0) {
    const opacity = Math.min(1, nextFilm.currentTime / fadeSeconds);
    nextFilm.style.opacity = opacity;
    if (opacity === 1) {
      currentFilm.pause();
      currentFilm.style.opacity = 0;
      currentFilm.classList.remove("is-current");
      nextFilm.classList.add("is-current");
      [currentFilm, nextFilm] = [nextFilm, currentFilm];
      clipIndex = (clipIndex + 1) % coverPlaylist.length;
      transitioning = false;
      loadClip(nextFilm, (clipIndex + 1) % coverPlaylist.length);
    }
  }
  animationFrame = requestAnimationFrame(advanceCover);
}

function updateCoverPlayback() {
  cancelAnimationFrame(animationFrame);
  watchedFilm = null;
  if (!heroVisible || document.hidden || reducedMotion.matches || dialog.open) {
    currentFilm.pause();
    nextFilm.pause();
    return;
  }
  if (!currentFilm.hasAttribute("src")) loadClip(currentFilm, clipIndex);
  animationFrame = requestAnimationFrame(advanceCover);
}

new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  if (!heroVisible) releaseOtherVideos();
  updateCoverPlayback();
}).observe(coverHero);
reducedMotion.addEventListener("change", updateCoverPlayback);
document.addEventListener("visibilitychange", updateCoverPlayback);
new MutationObserver(updateCoverPlayback).observe(dialog, {attributes: true, attributeFilter: ["open"]});
