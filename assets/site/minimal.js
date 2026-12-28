const studySections = {overview: "Overview", method: "Method"};

const studyNotes = {
  "dexterous-robots": {
    question: "What shape should a robot hand take?",
    answer: "We evolve the shape of the hand alongside its control policy. The resulting manipulators can look quite different even when they learn the same task.",
    result: "15 unseen objects", finding: "A two-appendage design rotated all 15 and kept 11 spinning for a full 30 seconds.",
    steps: [["Represent", "Encode a hand’s shape and joints in a space of possible designs."], ["Evolve", "Search that space and train a control policy for each candidate."], ["Build", "Print the selected hands and test them on real objects."]],
    closeupVideos: ["rotation-2-720p.mp4", "rotation-4-720p.mp4", "pick-720p.mp4"],
    caption: "Two- and four-finger hands rotate everyday objects, followed by a hand designed for grasping.",
  },
  "sim-to-real": {
    question: "How do you print a robot that evolved in simulation?",
    answer: "A virtual body specifies a shape. Our pipeline works out where the motors, electronics and wiring fit, then generates parts a builder can print and assemble.",
    result: "About 67%", finding: "Of 1,000 sampled designs, about two-thirds passed every fabrication stage.",
    steps: [["Separate", "Divide the voxel body into rigid bones and soft skin."], ["Fit", "Place actuators, reserve space for electronics and route their wires."], ["Transfer", "Print and assemble the robot, then run the walking policy trained in simulation."]],
    closeupVideos: ["closeup-triped.mp4"],
    caption: "The printed three-legged robot walks on the lab floor using its simulation-trained controller.",
  },
  "eco-moe": {
    question: "Can a new robot body reuse what earlier bodies learned?",
    answer: "A robot’s body determines which control experts it draws on. Related designs can share locomotion skills as their shapes evolve.",
    result: "3 locomotion tasks", finding: "The experiments cover flat ground, upright movement and terrain with potholes.",
    steps: [["Sample", "Draw body designs from an evolving distribution."], ["Route", "Use each body’s design coordinates to mix the control experts."], ["Evaluate", "Test locomotion and use the outcomes to guide the next generation."]],
    closeupVideos: ["upright-final-generation.mp4"],
    caption: "A robot from the final generation walks in simulation during the upright locomotion task.",
  },
  geotact: {
    question: "Can a robot find a buried object by touch?",
    answer: "The gripper feels its way through loose material. Small pushes help it locate the hidden object and bring it into a position it can grasp.",
    result: "28 unseen objects", finding: "The team demonstrated retrieval on 35 distinct objects, including the seven used in training.",
    steps: [["Sense", "Measure where the fingers make contact and how much force they feel."], ["Learn", "Train a retrieval policy in simulation with noisy tactile readings."], ["Retrieve", "Transfer the policy to a physical gripper and test it on buried objects."]],
    closeupVideos: ["yinsen-preview.mp4", "closeup-retrieval.mp4"],
    caption: "The fingers reach into the granular material and lift a buried can into view.",
  },
  carbonfish: {
    question: "How fast can a fish robot beat its tail with one motor?",
    answer: "A carbon-fiber frame stores elastic energy as it bends. One servo tips the frame between two stable shapes, swinging the tail back and forth.",
    result: "Up to 10 Hz", finding: "The prototype reached about ten tail-beat cycles per second.",
    steps: [["Design", "Model how the frame’s material and shape affect the torque needed to snap it through."], ["Build", "Prestress the carbon-fiber frame and attach the tail fin and a waterproof servo."], ["Test", "Compare the prototype’s fastest tail beat with the frequency predicted by the model."]],
    caption: "Side, front and exploded views of CarbonFish show its frame, electronics and tail fin.",
  },
  "soft-gripper": {
    question: "How do soft fingers pinch a flat piece of fabric?",
    answer: "A prestressed skeleton stores elastic energy. As the fingers snap closed, the fabric buckles into a fold that the gripper can lift.",
    result: "46 ms", finding: "The fingers close from an opening 86 mm wide.",
    steps: [["Prestress", "Load a flexible skeleton with elastic energy."], ["Snap", "Trigger the instability to bring the fingertips together quickly."], ["Pinch", "Catch the fold formed between the fingers and lift the fabric."]],
    closeupVideos: ["closeup-velvet.mp4", "closeup-actuation.mp4"],
    caption: "The gripper lifts a piece of velvet. A second view shows how the fingers snap shut.",
  },
  tensegrity: {
    question: "How does a chain of tensegrity modules bend?",
    answer: "I modeled the linked modules, built an arm prototype and compared its poses with the simulation.",
    steps: [["Model", "Describe the links, joints and their allowed motion."], ["Assemble", "Build the connected modules into an arm."], ["Compare", "Place the simulated poses beside the physical prototype."]],
    detailImage: "model-and-prototype-pose-1.webp", caption: "The linked modules bend as the tensegrity arm changes pose.",
  },
  biped: {
    question: "What does a walking gait look like before it reaches hardware?",
    answer: "I used MuJoCo to explore the motion of a two-legged robot before transferring the gait to the built machine.",
    steps: [["Build", "Construct the two-legged robot."], ["Simulate", "Model the biped in MuJoCo and explore walking gaits."], ["Transfer", "Bring the simulated gait to the hardware."]],
    caption: "The biped walks using a gait developed in MuJoCo.",
  },
  evolution: {
    question: "Which soft shapes evolve to move?",
    answer: "A spring–mass simulation lets the shapes of soft robots change over generations. Selection favors bodies that travel farther.",
    steps: [["Represent", "Connect masses with springs to form a body."], ["Simulate", "Evaluate how the soft structure moves."], ["Select", "Use movement to select designs for the next generation."]],
    caption: "The simulation compares spring–mass bodies across generations.",
  },
  "solar-aircraft": {
    question: "How do solar cells fit into a lightweight airframe?",
    answer: "Our team designed, built and flew a fixed-wing aircraft with solar panels distributed along its wing.",
    steps: [["Design", "Lay out the airframe and the solar-covered wing."], ["Build", "Assemble the fixed-wing aircraft."], ["Test", "Fly the completed aircraft."]],
    closeupVideos: ["closeup-takeoff.mp4", "closeup-ground-test.mp4"],
    caption: "The solar-powered aircraft takes off from a running track. A ground test shows the wing up close.",
  },
  trajectory: {
    question: "How does one flight path look from different viewpoints?",
    answer: "I simulated a rocket trajectory and plotted the same path around Earth from several angles.",
    steps: [["Simulate", "Compute the trajectory in the flight model."], ["Plot", "Place the resulting path around the globe."], ["Inspect", "Compare the same trajectory in three views."]],
    caption: "Three views of the same simulated trajectory around Earth.",
  },
};

function studyPaperLinks(work) {
  return paperLinks({paper: work.preprint || work.paper, website: work.website, videoUrl: work.videoUrl});
}

function studyRow(work) {
  const title = work.paper
    ? publicationTitleLink(work)
    : `<button type="button" class="plain-title" data-project="${work.id}">${work.title}</button>`;
  const media = work.previewVideo || (work.paper && work.video)
    ? `<video class="study-loop" data-src="${asset(work, work.previewVideo || "preview-loop.mp4")}" poster="${asset(work, "thumbnail-324.webp")}" width="576" height="324" muted loop playsinline preload="none" aria-hidden="true"></video>`
    : `<img src="${asset(work, "thumbnail-324.webp")}" alt="" loading="lazy">`;
  return `<article class="plain-row study-row" id="project-${work.id}" data-study="${work.id}" aria-labelledby="study-title-${work.id}">
    <div class="plain-entry"><div class="plain-meta">${label(work.venue || work.field)}${work.accepted ? " (Accepted)" : ""}</div>
      <h3 id="study-title-${work.id}">${title}</h3>
      ${youtubeLink(work)}
      ${work.paper ? `<p class="study-authors">${byline(work)}</p>${studyPaperLinks(work)}` : ""}</div>
    <button class="study-thumb" type="button" data-peek aria-controls="work-preview" aria-expanded="false" aria-label="${label("Preview")} ${work.title}">${media}</button>
  </article>`;
}

function renderMinimalStudy() {
  main.className = "page minimal-page study-page";
  main.innerHTML = `${layout === "cover" ? "" : plainIntroduction()}
    <section id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}<div class="plain-list">${publications.map(studyRow).join("")}</div>
    </section>
    <div class="study-rail"><div class="study-sticky">
      <aside class="study-panel" id="work-preview" role="region" aria-label="${label("Work preview")}" hidden></aside>
    </div></div>
    <div class="front-foot">${scholarLink}</div>${lowerSections(studyRow)}`;
  setupStudyPreview();
}

function studyPanelContent(work) {
  const note = chinese ? {...studyNotes[work.id], ...worksZh[work.id]} : studyNotes[work.id];
  const file = note.detailImage || work.image || work.cover;
  const motion = (note.closeupVideos || []).map(file =>
    `<video data-src="${asset(work, file)}" muted playsinline preload="none" aria-hidden="true" hidden></video>`
  ).join("");
  return `<div class="study-panel-head">
    <div><p>${work.title}</p>${work.paper ? studyPaperLinks(work) : youtubeLink(work)}</div>
    <button type="button" class="study-dismiss" aria-label="${label("Close preview")}" data-dismiss>${closeIcon}</button></div>
    <figure class="study-figure"><div class="study-close-frame">
      <img src="${asset(work, file)}" alt="">
      ${motion}
      </div><figcaption>${note.caption}</figcaption></figure>
    ${work.creditHtml ? `<p class="study-credit">${work.creditHtml}</p>` : ""}
    <div class="study-tabs" role="tablist" aria-label="${label("Preview details")}">
      ${Object.entries(studySections).map(([id, name]) => `<button type="button" role="tab" id="tab-${id}"
        data-section="${id}" aria-controls="detail-${id}">${label(name)}</button>`).join("")}
    </div>
    <div id="detail-overview" role="tabpanel" aria-labelledby="tab-overview" tabindex="0">
      <h3 class="study-question">${note.question}</h3><p class="study-answer">${note.answer}</p>
      ${note.result ? `<div class="study-result"><strong>${note.result}</strong><p>${note.finding}</p></div>` : ""}
    </div>
    <div id="detail-method" role="tabpanel" aria-labelledby="tab-method" tabindex="0">
      <ol class="study-steps">${note.steps.map(([verb, detail]) =>
        `<li><strong>${verb}</strong><p>${detail}</p></li>`).join("")}</ol>
    </div>
    <div class="study-actions">
      ${work.demo ? `<a href="${work.demo}">${label("Demo video")}</a>` : ""}
      <button type="button" data-project="${work.id}">${label(work.video || work.youtubeCover ? "Full video" : "Project details")}</button></div>`;
}

function watchStudyMotion(update) {
  function synchronize() {
    update(!reducedMotion.matches && !document.hidden && !dialog.open);
  }
  const observer = new MutationObserver(synchronize);
  observer.observe(dialog, {attributes: true, attributeFilter: ["open"]});
  reducedMotion.addEventListener("change", synchronize);
  document.addEventListener("visibilitychange", synchronize);
  synchronize();
  return () => {
    observer.disconnect();
    reducedMotion.removeEventListener("change", synchronize);
    document.removeEventListener("visibilitychange", synchronize);
  };
}

function playStudyCloseup(clips) {
  const queue = [...clips];
  let active = false;
  function load(video) {
    if (video.hasAttribute("src")) return;
    video.preload = "auto";
    video.src = video.dataset.src;
  }
  function playCurrent() {
    const current = queue[0];
    if (!current) return;
    if (!active) return current.pause();
    load(current);
    current.loop = queue.length === 1;
    current.play().catch(() => {});
  }
  for (const clip of clips) {
    clip.onplaying = () => {
      if (clip !== queue[0] || !active) return;
      for (const video of clips) video.hidden = video !== clip;
      if (queue.length > 1) load(queue[1]);
    };
    clip.onended = () => {
      if (clip !== queue[0]) return;
      queue.push(queue.shift());
      playCurrent();
    };
    clip.onerror = () => {
      const index = queue.indexOf(clip);
      if (index < 0) return;
      queue.splice(index, 1);
      clip.hidden = true;
      if (index === 0) playCurrent();
    };
  }
  const stopWatching = watchStudyMotion(enabled => {
    active = enabled;
    playCurrent();
  });
  return () => {
    stopWatching();
    for (const clip of clips) {
      clip.onplaying = clip.onended = clip.onerror = null;
      clip.pause();
      clip.removeAttribute("src");
      clip.load();
    }
  };
}

let studyYouTubeReady;
function loadStudyYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!studyYouTubeReady) {
    studyYouTubeReady = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      script.onerror = () => {
        studyYouTubeReady = null;
        script.remove();
        resolve(null);
      };
      document.head.append(script);
    });
  }
  return studyYouTubeReady;
}

function youtubeLink(work) {
  if (!work.youtubeCover) return "";
  return `<a class="youtube-source" href="https://www.youtube.com/watch?v=${work.youtubeCover}" target="_blank" rel="noopener">YouTube ↗</a>`;
}

// Share the interactive player between the preview and the project dialog.
function mountYouTube(frame, work, {autoplay, loop}) {
  if (location.origin === "null") return;
  const id = work.youtubeCover;
  const params = new URLSearchParams({
    enablejsapi: 1, origin: location.origin, playsinline: 1, controls: 1, rel: 0
  });
  if (loop) {
    params.set("loop", "1");
    params.set("playlist", id);
  }
  const iframe = document.createElement("iframe");
  iframe.title = work.title;
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.src = `https://www.youtube.com/embed/${id}?${params}`;
  const status = document.createElement("span");
  status.className = "youtube-status";
  status.textContent = label("Loading YouTube…");
  frame.classList.add("youtube-frame");
  frame.append(iframe, status);

  let player;
  let disposed = false;
  function unavailable() {
    iframe.classList.remove("ready");
    status.hidden = false;
    status.textContent = label("YouTube unavailable");
  }
  // A slow connection can still recover after the loading message times out.
  const timeout = setTimeout(unavailable, 15000);
  loadStudyYouTube().then(api => {
    if (disposed) return;
    if (!api) return unavailable();
    player = new api.Player(iframe, {events: {
      onReady({target}) {
        if (disposed) return;
        clearTimeout(timeout);
        status.hidden = true;
        // Keep native controls visible even if autoplay is blocked, paused or buffering.
        iframe.classList.add("ready");
        if (autoplay && !document.hidden) {
          target.mute();
          target.playVideo();
        }
      },
      onError: unavailable
    }});
  }).catch(unavailable);
  return () => {
    disposed = true;
    clearTimeout(timeout);
    player?.destroy();
    iframe.remove();
    status.remove();
    frame.classList.remove("youtube-frame");
  };
}

function playStudyYouTube(frame, work) {
  let unmount;
  const stopWatching = watchStudyMotion(enabled => {
    if (enabled) unmount ??= mountYouTube(frame, work, {autoplay: true, loop: true});
    else {
      unmount?.();
      unmount = null;
    }
  });
  return () => {
    stopWatching();
    unmount?.();
  };
}

function setupStudyPlayback() {
  const videos = [...main.querySelectorAll(".study-loop")];
  let ready = !document.querySelector(".cover-hero");
  document.addEventListener("study-videos-ready", () => {
    ready = true;
    synchronize();
  }, {once: true});
  function synchronize() {
    const shouldPlay = ready && !reducedMotion.matches && !document.hidden && !dialog.open;
    for (const video of videos) {
      if (!shouldPlay) video.pause();
      else {
        if (!video.hasAttribute("src")) video.src = video.dataset.src;
        if (video.paused) video.play().catch(() => {});
      }
    }
  }
  main.addEventListener("click", synchronize, {once: true});
  reducedMotion.addEventListener("change", synchronize);
  document.addEventListener("visibilitychange", synchronize);
  new MutationObserver(synchronize).observe(dialog, {attributes: true, attributeFilter: ["open"]});
  synchronize();
}

function setupStudyPreview() {
  const sticky = main.querySelector(".study-sticky");
  const panel = sticky.querySelector(".study-panel");
  const rows = [...main.querySelectorAll(".study-row")];
  const wide = matchMedia("(min-width: 1001px)");
  const params = new URL(location.href).searchParams;
  const hoverDelayMs = 800;
  const gapIdleMs = 160;
  let section = params.get("preview") === "method" ? "method" : "overview";
  let selected = null;
  let openedByClick = false;
  let ignoreFocus = false;
  let stopPreviewVideo;
  let hoverTimer;
  let gapTimer;

  function cancelPendingHover() {
    clearTimeout(hoverTimer);
  }
  function placePreview() {
    const parent = !wide.matches && selected ? selected : sticky;
    if (panel.parentElement !== parent) parent.append(panel);
  }
  function selectSection(value) {
    section = value;
    for (const tab of panel.querySelectorAll("[data-section]")) {
      const active = tab.dataset.section === section;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  function markRow(row, active) {
    row.classList.toggle("previewing", active);
    row.querySelector("[data-peek]").setAttribute("aria-expanded", String(active));
  }
  function startPreviewVideo(work) {
    const frame = panel.querySelector(".study-close-frame");
    const clips = frame.querySelectorAll("video");
    if (clips.length) stopPreviewVideo = playStudyCloseup(clips);
    else if (work.youtubeCover) stopPreviewVideo = playStudyYouTube(frame, work);
  }
  function show(row) {
    cancelPendingHover();
    clearTimeout(gapTimer);
    if (selected === row) return;
    stopPreviewVideo?.();
    stopPreviewVideo = null;
    if (selected) {
      markRow(selected, false);
      openedByClick = false;
    }
    selected = row;
    const work = projectById.get(row.dataset.study);
    markRow(row, true);
    placePreview();
    panel.innerHTML = studyPanelContent(work);
    panel.setAttribute("aria-label", `${work.title} · ${label("Close-up")}`);
    selectSection(section);
    panel.hidden = false;
    if (wide.matches) sticky.scrollTop = 0;
    startPreviewVideo(work);
  }
  function dismiss(restoreFocus = false) {
    cancelPendingHover();
    clearTimeout(gapTimer);
    if (!selected) return;
    if (restoreFocus) {
      ignoreFocus = true;
      selected.querySelector("[data-peek]").focus({preventScroll: true});
      ignoreFocus = false;
    }
    stopPreviewVideo?.();
    stopPreviewVideo = null;
    markRow(selected, false);
    selected = null;
    openedByClick = false;
    panel.hidden = true;
    panel.replaceChildren();
    placePreview();
  }

  function trackPointer(event, target) {
    if (event.pointerType === "touch" || dialog.open) return;
    if (openedByClick && panel.querySelector(".youtube-frame")) return;
    if (!target && event.target.closest?.(".youtube-frame")) return;
    if (!target || target === window) {
      dismiss();
      return;
    }
    if (!selected) return;
    clearTimeout(gapTimer);
    if (selected.contains(target) || panel.contains(target)) return;
    if (target === sticky && sticky.scrollHeight > sticky.clientHeight) return;
    if (wide.matches) {
      const rowBox = selected.getBoundingClientRect();
      const panelBox = panel.getBoundingClientRect();
      // Allow a direct crossing between the columns, including slow pointer movements.
      if (event.clientX >= rowBox.right && event.clientX < panelBox.left &&
          event.clientY >= Math.min(rowBox.top, panelBox.top) &&
          event.clientY < Math.max(rowBox.bottom, panelBox.bottom)) {
        gapTimer = setTimeout(dismiss, gapIdleMs);
        return;
      }
    }
    dismiss();
  }

  for (const row of rows) {
    row.addEventListener("pointerenter", event => {
      if (!wide.matches || event.pointerType === "touch" || dialog.open) return;
      if (selected === row) {
        clearTimeout(gapTimer);
        return;
      }
      dismiss();
      hoverTimer = setTimeout(() => {
        if (!document.hidden && !dialog.open && row.matches(":hover")) show(row);
      }, hoverDelayMs);
    });
    row.addEventListener("pointerleave", cancelPendingHover);
    row.addEventListener("focusin", event => {
      if (!ignoreFocus && !panel.contains(event.target) && event.target.matches(":focus-visible")) show(row);
    });
    row.querySelector("[data-peek]").addEventListener("click", event => {
      if (selected === row && openedByClick) { dismiss(); return; }
      show(row);
      openedByClick = true;
      if (event.detail === 0) panel.querySelector("[data-dismiss]").focus({preventScroll: true});
    });
  }
  panel.addEventListener("click", event => {
    if (event.target.closest("[data-dismiss]")) dismiss(true);
    const tab = event.target.closest("[data-section]");
    if (tab) {
      selectSection(tab.dataset.section);
      updateViewUrl("preview", section, "overview");
    }
  });
  panel.addEventListener("keydown", event => {
    if (!event.target.matches("[data-section]")) return;
    const keys = {ArrowLeft: "previousElementSibling", ArrowRight: "nextElementSibling"};
    const tabs = event.target.parentElement;
    let next;
    if (event.key === "Home") next = tabs.firstElementChild;
    else if (event.key === "End") next = tabs.lastElementChild;
    else if (event.key in keys) next = event.target[keys[event.key]]
      || (event.key === "ArrowLeft" ? tabs.lastElementChild : tabs.firstElementChild);
    if (!next) return;
    event.preventDefault();
    next.focus({preventScroll: true});
    next.click();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !dialog.open) {
      dismiss(panel.contains(document.activeElement));
    }
  });
  document.addEventListener("pointerout", event => trackPointer(event, event.relatedTarget));
  document.addEventListener("pointermove", event => trackPointer(event, event.target), {passive: true});
  document.addEventListener("pointercancel", event => trackPointer(event, null));
  document.addEventListener("pointerdown", event => {
    if (!dialog.open && !event.target.closest(".study-row, .study-panel")) dismiss();
  });
  document.addEventListener("focusin", event => {
    if (!dialog.open && !event.target.closest(".study-row, .study-panel")) dismiss();
  });
  wide.addEventListener("change", () => {
    cancelPendingHover();
    clearTimeout(gapTimer);
    // Moving an iframe between the side panel and the inline row resets its document.
    const work = selected && projectById.get(selected.dataset.study);
    if (work?.youtubeCover) stopPreviewVideo?.();
    placePreview();
    if (work?.youtubeCover) startPreviewVideo(work);
  });
  function leaveWindow() {
    if (wide.matches && !dialog.open) dismiss();
    else cancelPendingHover();
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) leaveWindow(); });
  window.addEventListener("blur", () => {
    // Focus moves into the embedded player when its controls are clicked.
    if (!panel.contains(document.activeElement) || document.activeElement.tagName !== "IFRAME") leaveWindow();
  });
  setupStudyPlayback();
  for (const work of projects) {
    const image = new Image();
    image.fetchPriority = "low";
    image.src = asset(work, studyNotes[work.id].detailImage || work.image || work.cover);
  }
  const linkedWork = params.get("work");
  const linkedRow = rows.find(row => row.dataset.study === linkedWork);
  if (linkedRow) show(linkedRow);
}
