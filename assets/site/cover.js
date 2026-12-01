const coverHero = document.querySelector(".cover-hero");
coverHero.querySelector(".cover-content").innerHTML = `
  <div class="cover-identity">${profilePhoto}<h1>Zihan Guo <span lang="zh-Hans">郭子涵</span></h1></div>
  <div class="bio-copy">${bio}</div>`;

const coverFilm = coverHero.querySelector("video");
let heroVisible = false;

coverFilm.addEventListener("error", () => coverHero.classList.remove("is-playing"));
// A decoded first frame can be visible while the player is still buffering.
// Reveal the film only once its playback clock has actually advanced.
coverFilm.addEventListener("timeupdate", () => {
  if (!coverFilm.paused && coverFilm.currentTime > 0 && coverFilm.readyState >= 2) {
    coverHero.classList.add("is-playing");
  }
});

function updateCoverPlayback() {
  if (!heroVisible || document.hidden || reducedMotion.matches || dialog.open) {
    coverFilm.pause();
    return;
  }
  coverFilm.play().catch(() => {});
}

new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  updateCoverPlayback();
}).observe(coverHero);
reducedMotion.addEventListener("change", updateCoverPlayback);
document.addEventListener("visibilitychange", updateCoverPlayback);
new MutationObserver(updateCoverPlayback).observe(dialog, {attributes: true, attributeFilter: ["open"]});
