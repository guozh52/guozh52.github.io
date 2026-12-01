// Alternate papers so different takes from one experiment stay apart even
// when the last video loops back to the first.
const reelScenes = [
  ["dexterous-robots"], ["sim-to-real"], ["soft-gripper"],
  ["dexterous-robots", "tennis-ball-loop.mp4"], ["geotact"],
  ["dexterous-robots", "rotation-4finger-zoom-grid.mp4"], ["eco-moe"],
  ["dexterous-robots", "pick-zoom-grid.mp4"], ["soft-gripper", "gripper-actuation.mp4"],
];

function setupReelEdges(panel) {
  const modes = {clear: "Clear", fine: "Fine fade", soft: "Soft fade", wide: "Wide fade", glass: "Glass", frosted: "Frosted"};
  const key = "portfolio.reel.edge";
  const selected = initialPreference("edge", key, modes, "fine");
  const choices = panel.querySelector(".edge-choices");
  choices.innerHTML = Object.entries(modes).map(([value, label]) =>
    `<label class="edge-choice"><input type="radio" name="reel-edge" value="${value}" ${value === selected ? "checked" : ""}><span>${label}</span></label>`
  ).join("");
  panel.dataset.edge = selected;
  updateViewUrl("edge", selected, "fine");
  choices.addEventListener("change", event => {
    const value = event.target.value;
    if (!Object.hasOwn(modes, value)) return;
    panel.dataset.edge = value;
    try {
      localStorage.setItem(key, value);
    } catch {
      // The effect is still applied for this visit.
    }
    updateViewUrl("edge", value, "fine");
  });
}

function mountPublicationReel() {
  const panel = main.querySelector(".work-reel");
  setupReelEdges(panel);
  const surface = panel.querySelector(".reel-media");
  const title = panel.querySelector(".reel-title");
  const toggle = panel.querySelector(".reel-toggle");
  let index = 0;
  let frame = null;
  let video = null;
  let timer;
  let paused = reducedMotion.matches;
  let inView = false;

  function mayPlay() {
    return !paused && inView && !document.hidden && !dialog.open;
  }

  function nextScene() {
    index = (index + 1) % reelScenes.length;
    showScene();
  }

  function syncPlayback() {
    clearTimeout(timer);
    toggle.textContent = paused ? "Play" : "Pause";
    toggle.setAttribute("aria-label", paused ? "Play publication reel" : "Pause publication reel");
    if (!mayPlay()) {
      video?.pause();
      return;
    }
    if (!video) {
      timer = setTimeout(nextScene, 4200);
      return;
    }
    if (video.ended) {
      nextScene();
      return;
    }
    const active = video;
    active.play().catch(error => {
      if (video !== active || error.name === "AbortError") return;
      if (error.name === "NotAllowedError") {
        paused = true;
        syncPlayback();
      } else useStill(active);
    });
  }

  function useStill(clip) {
    if (video !== clip) return;
    video = null;
    clip.pause();
    clip.removeAttribute("src");
    clip.load();
    clip.remove();
    syncPlayback();
  }

  function showScene() {
    clearTimeout(timer);
    video?.pause();
    const previous = frame;
    // Keep just the outgoing frame while the next poster or video becomes ready.
    for (const old of Array.from(surface.children)) if (old !== previous) old.remove();
    const [id, take] = reelScenes[index];
    const work = publications.find(paper => paper.id === id);
    const file = take || work.previewVideo || work.video;
    const poster = take && take === work.screenVideo ? work.screenCover : work.cover;
    const incoming = document.createElement("div");
    incoming.className = "reel-frame";
    incoming.dataset.work = id;
    if (!previous) incoming.classList.add("visible");
    const reveal = () => {
      if (frame !== incoming || incoming.classList.contains("visible")) return;
      incoming.classList.add("visible");
      if (previous) setTimeout(() => previous.remove(), reducedMotion.matches ? 0 : 700);
    };
    frame = incoming;
    surface.append(incoming);
    const still = document.createElement("img");
    still.alt = "";
    if (!previous) still.fetchPriority = "high";
    still.addEventListener("load", reveal, {once: true});
    still.addEventListener("error", reveal, {once: true});
    still.src = asset(work, poster);
    incoming.append(still);
    title.textContent = work.title;
    title.dataset.project = id;
    title.setAttribute("aria-label", `View ${work.title}`);
    video = null;
    if (file) {
      const clip = document.createElement("video");
      video = clip;
      clip.muted = true;
      clip.playsInline = true;
      clip.preload = "none";
      clip.addEventListener("playing", () => {
        if (video !== clip) return;
        clearTimeout(timer);
        clip.classList.add("playing");
        reveal();
      });
      clip.addEventListener("waiting", () => {
        if (video !== clip || !mayPlay()) return;
        clearTimeout(timer);
        timer = setTimeout(() => useStill(clip), 10000);
      });
      clip.addEventListener("ended", () => { if (video === clip && mayPlay()) nextScene(); });
      clip.addEventListener("error", () => useStill(clip), {once: true});
      clip.src = asset(work, file);
      incoming.append(clip);
    }
    syncPlayback();
  }

  toggle.addEventListener("click", () => { paused = !paused; syncPlayback(); });
  panel.querySelector(".reel-next").addEventListener("click", nextScene);
  document.addEventListener("visibilitychange", syncPlayback);
  new MutationObserver(syncPlayback).observe(dialog, {attributes: true, attributeFilter: ["open"]});
  reducedMotion.addEventListener("change", event => { paused = event.matches; syncPlayback(); });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(panel);
  showScene();
}

mountPublicationReel();
