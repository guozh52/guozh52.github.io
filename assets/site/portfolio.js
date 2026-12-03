const publications = [
  {
    id: "dexterous-robots",
    folder: "ICLR2027_dexterous_robots",
    title: "Evolving dexterous robots",
    paperTitle: "Evolving Dexterous Robots from Scratch",
    authors: ["Zihan Guo", "Shuzhe Zhang", "Muhan Li", "Peiyang Li", "Sam Kriegman"],
    coFirstAuthors: ["Zihan Guo", "Shuzhe Zhang", "Muhan Li"],
    venue: "Under review",
    detailVenue: "ICLR 2027 submission",
    paper: "https://arxiv.org/abs/2609.33101",
    website: "https://evodexbots.github.io/",
    field: "Robot design",
    cover: "cube-rotation.webp",
    alt: "A two-appendage robot rotating a multicolored cube",
    video: "rotation-2finger-grid.mp4",
    screenVideo: "tennis-ball-loop.mp4",
    screenCover: "tennis-ball-grasp.webp",
    screenAlt: "A freeform robot grasping a yellow tennis ball",
    text: "Can a robot evolve its own hand? We search over the shape, arrangement, and motion of its appendages, then build the resulting designs to test them on everyday objects.",
  },
  {
    id: "eco-moe",
    folder: "eco-moe",
    title: "ECo-MoE",
    paperTitle: "ECo-MoE: Embodiment-Conditioned Mixture of Experts Increases the Evolvability of Robots",
    authors: ["Yibin Wang", "Muhan Li", "Zihan Guo", "Sam Kriegman"],
    venue: "ICML 2026",
    paper: "https://arxiv.org/abs/2605.24225",
    website: "https://eco-moe.github.io/",
    cover: "upright-final-poster.webp",
    video: "upright-final-generation.mp4",
    previewVideo: "upright-final-loop.mp4",
    alt: "The final-generation ECo-MoE robot walking upright in simulation",
    text: "As robot bodies evolve, each design draws on a different mix of learned control policies. We test how this changes the bodies and gaits that emerge on different terrains.",
  },
  {
    id: "sim-to-real",
    folder: "ICRA2027_auto_sim2real",
    title: "Sim-to-real blueprints",
    paperTitle: "Creating Manufacturable Blueprints for Coarse-Grained Virtual Robots",
    authors: ["Zihan Guo", "Muhan Li", "Shuzhe Zhang", "Sam Kriegman"],
    venue: "Under review",
    detailVenue: "ICRA submission · 2026 preprint",
    paper: "https://arxiv.org/abs/2603.13582",
    field: "Digital fabrication",
    cover: "walking-triped.webp",
    alt: "A blue, three-legged robot walking across the lab floor",
    video: "walking-triped.mp4",
    text: "We turn a simulated robot body into parts that can be printed and assembled. The pipeline makes room for motors, electronics, and wiring. This three-legged robot is one of the resulting builds.",
  },
  {
    id: "geotact",
    folder: "geotact",
    title: "GeoTact",
    paperTitle: "Tactile-based Object Retrieval from Granular Media",
    authors: ["Jingxi Xu", "Yinsen Jia", "Dongxiao Yang", "Patrick Meng", "Xinyue Zhu", "Zihan Guo", "Shuran Song", "Matei Ciocarlie"],
    venue: "Autonomous Robots 2025",
    paper: "https://arxiv.org/abs/2402.04536",
    website: "https://jxu.ai/geotact/",
    field: "Tactile manipulation",
    cover: "yinsen-preview.webp",
    previewVideo: "yinsen-preview-324.mp4",
    video: "retrieval.mp4",
    alt: "A tactile robotic gripper retrieving a buried can from a bin of granular material",
    text: "A robot uses tactile feedback to locate and grasp objects hidden from view. In this trial, its gripper reaches into the granular material and retrieves a can.",
    creditHtml: 'Cover preview: <a href="https://yjia.net/#publications">Yinsen Jia</a> · Full video: <a href="https://jxu.ai/geotact/">GeoTact team</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>',
  },
  {
    id: "carbonfish",
    folder: "carbonfish",
    title: "CarbonFish",
    paperTitle: "CarbonFish — A Bistable Underactuated Compliant Fish Robot Capable of High Frequency Undulation",
    authors: ["Zechen Xiong", "Zihan Guo", "Mark Liu", "Jialong Ning", "Hod Lipson"],
    venue: "arXiv · 2023",
    paper: "https://arxiv.org/abs/2311.03223",
    demo: "https://www.youtube.com/watch?v=KkzBR8yb-OY",
    field: "Soft robotics",
    cover: "figure-1.webp",
    alt: "Side, front and exploded views of CarbonFish",
    text: "A single servo flexes a prestressed carbon-fiber frame. As the frame snaps between two stable shapes, the tail beats from side to side at up to 10 Hz.",
    creditHtml: '<a href="https://arxiv.org/pdf/2311.03223#page=1">Fig. 1, Xiong et al.</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>',
  },
  {
    id: "soft-gripper",
    folder: "bionic-soft-gripper",
    title: "Bionic soft gripper",
    paperTitle: "Rapid Grasping of Fabric Using Bionic Soft Grippers with Elastic Instability",
    authors: ["Zechen Xiong", "Zihan Guo", "Li Yuan", "Yufeng Su", "Yitong Liu", "Hod Lipson"],
    venue: "IROS 2023",
    paper: "https://doi.org/10.1109/IROS55552.2023.10341428",
    preprint: "https://arxiv.org/abs/2301.09688",
    videoUrl: "https://www.youtube.com/watch?v=9NDrCWhDkSY",
    field: "Soft robotics",
    cover: "gripper-on-fabric.webp",
    alt: "An orange soft gripper closing on violet fabric",
    video: "grasping-velvet.mp4",
    text: "A compliant gripper inspired by the snap of a finger closes quickly enough to pinch fabric. The clip shows it lifting a piece of velvet from a flat surface.",
  },
];

const projects = [
  {
    id: "tensegrity",
    folder: "tensegrity-manipulator",
    title: "Tensegrity manipulator",
    field: "Mechanism design",
    cover: "prototype.webp",
    alt: "The linked segments of a black tensegrity arm on the lab floor",
    text: "A manipulator built from connected tensegrity modules. I modeled how the arm changes shape and compared its simulated poses with a physical prototype.",
  },
  {
    id: "biped",
    folder: "bipedal-robot",
    title: "Learning to walk",
    field: "Bipedal locomotion",
    cover: "biped-cover.webp",
    image: "mujoco-simulation.webp",
    alt: "A small pink biped walking on a blue checkerboard in MuJoCo",
    text: "I built a two-legged robot and used MuJoCo to explore walking gaits before transferring them to hardware. The image shows the biped in its simulation environment.",
  },
  {
    id: "evolution",
    folder: "evolutionary-robotics",
    title: "Evolving soft robots",
    field: "Artificial life",
    cover: "evolution-cover.webp",
    image: "evolution-across-generations.webp",
    alt: "A spring-mass robot visualized as a network of colored struts",
    text: "An experiment in evolving simulated soft robots. Spring-mass bodies change across generations as selection favors designs that can move.",
  },
  {
    id: "solar-aircraft",
    folder: "solar-powered-aircraft",
    title: "Solar-powered aircraft",
    field: "Flight hardware",
    cover: "aircraft-on-ground.webp",
    alt: "A long blue solar-panel wing mounted on a lightweight aircraft",
    text: "Our team designed, built, and flew this solar-powered aircraft. Solar cells span its long, lightweight wing.",
  },
  {
    id: "trajectory",
    folder: "rocket-trajectory-simulation",
    title: "Rocket trajectory simulation",
    field: "Flight dynamics",
    cover: "trajectory-cover.webp",
    image: "trajectory-views.webp",
    alt: "A trajectory plotted around a globe from several viewpoints",
    text: "A flight dynamics simulation visualized from three viewpoints. The different views show how the same path wraps around Earth.",
  },
];

if (chinese) {
  for (const work of [...publications, ...projects]) {
    const copy = worksZh[work.id];
    work.text = copy.text || copy.answer;
    work.alt = copy.caption;
    if (copy.title) work.title = copy.title;
    if (copy.field) work.field = copy.field;
    if (work.creditHtml) work.creditHtml = work.creditHtml
      .replace("Cover preview:", "封面视频：").replace("Full video:", "完整视频：")
      .replace("GeoTact team", "GeoTact 团队")
      .replace("Photo cropped from", "图片裁自");
  }
}
const layout = document.documentElement.dataset.style || document.documentElement.dataset.layout;
const main = document.getElementById("portfolio");
const dialog = document.getElementById("detail");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const lab = "https://www.xenobot.group/";
const github = "https://github.com/guozh52";
const googleScholar = "https://scholar.google.com/citations?user=TDSUE6AAAAAJ";
const bio = chinese ? bioZh : `
  <p>I am a 3rd-year PhD student in mechanical engineering at <a class="school-link" href="https://www.northwestern.edu/">Northwestern University</a>, advised by Professor <a href="https://skriegman.github.io/">Sam Kriegman</a> in the <a href="${lab}">Xenobot Lab</a>. Previously, I earned my Master of Science in Mechanical Engineering in 2024 from <a class="school-link" href="https://www.columbia.edu/">Columbia University</a>, where I specialized in robotics and conducted research in the <a href="https://www.creativemachineslab.com/">Creative Machines Lab</a> under the supervision of Professor <a href="https://www.hodlipson.com/">Hod Lipson</a>. I received my Bachelor of Engineering in Theoretical and Applied Mechanics from <a class="school-link" href="https://www.sysu.edu.cn/sysuen/">Sun Yat-sen University</a> in 2022.</p>
  <p>I’m interested in AI-assisted design for robotic systems. My current research focuses on the co-design of dexterous robot hands and their controllers. Longer term, I’d like to advance robotic dexterity and build CAD agents that help engineers design complete mechanical systems.</p>`;
const portrait = "assets/profile/portrait.webp";
const profilePhoto = `<button class="portrait-link" type="button" data-about aria-label="${label("About Zihan Guo")}"><img src="${portrait}" width="1280" height="1600" alt="${label("Portrait of Zihan Guo")}"></button>`;
const projectById = new Map([...publications, ...projects].map(work => [work.id, work]));
const asset = (project, file) => `assets/projects/${project.folder}/${file}`;
const closeIcon = '<span class="close-icon" aria-hidden="true"></span>';
const authorLinks = `<div class="author-links"><a href="${github}">GitHub</a></div>`;
const scholarLink = `<div class="author-links"><a href="${googleScholar}">Google Scholar</a></div>`;
const cn = '<span class="chinese" lang="zh-Hans">郭子涵</span>';

function arxivRelease({paperTitle, paper}) {
  if (chinese) return `我们在 arXiv 上发布了 <a href="${paper}">${paperTitle}</a>。`;
  return `We released <a href="${paper}">${paperTitle}</a> on arXiv.`;
}

function paperAcceptance({paperTitle, paper, venue}) {
  if (chinese) return `<a href="${paper}">${paperTitle}</a> 被 ${venue} 接收。`;
  return `<a href="${paper}">${paperTitle}</a> was accepted to ${venue}.`;
}

const recentNews = [
  {date: "2026-09-27", label: "Sep 2026", text: arxivRelease(projectById.get("dexterous-robots"))},
  {date: "2026-08", label: "Aug 2026", text: chinese ? "我顺利通过了博士资格考试。" : "I successfully passed my qualifying exam."},
  {date: "2026-04", label: "Apr 2026", text: paperAcceptance({
    paperTitle: "ECo-MoE", paper: "https://proceedings.mlr.press/v306/wang26dk.html", venue: "ICML 2026",
  })},
  {date: "2026-03-13", label: "Mar 2026", text: arxivRelease(projectById.get("sim-to-real"))},
  {date: "2025-08-20", label: "Aug 2025", text: paperAcceptance({
    paperTitle: "GeoTact", paper: "https://doi.org/10.1007/s10514-025-10212-9", venue: "<em>Autonomous Robots</em>",
  })},
  {date: "2024", label: "2024", text: chinese ? '我加入了 Northwestern University 的 <a href="https://www.xenobot.group/team">Xenobot Lab</a>，开始攻读博士学位。' : 'I joined the <a href="https://www.xenobot.group/team">Xenobot Lab</a> at Northwestern University to start my PhD.'},
  {date: "2024", label: "2024", text: chinese ? '我获得了 Columbia University 机械工程理学硕士学位。' : 'I earned my M.S. in mechanical engineering at Columbia University.'},
  {date: "2023-06", label: "Jun 2023", text: paperAcceptance(projectById.get("soft-gripper"))},
];

const education = [
  {school: "Northwestern University", degree: "PhD in Mechanical Engineering", start: "2024", logo: "northwestern.png", url: "https://www.northwestern.edu/"},
  {school: "Columbia University", degree: "M.S. in Mechanical Engineering (Robotics and Control)", start: "2022", end: "2024", logo: "columbia.png", url: "https://www.columbia.edu/"},
  {school: "Sun Yat-sen University", degree: "B.Eng. in Theoretical and Applied Mechanics", start: "2018", end: "2022", logo: "sun-yat-sen.png", url: "https://www.sysu.edu.cn/sysuen/"},
];

const palettes = {
  paper: "Paper", graphite: "Graphite", slate: "Slate Blue", sage: "Sage",
  petrol: "Petrol", clay: "Clay", plum: "Plum", original: "Original",
};
const paletteName = name => chinese && name === "Paper" ? "纸白" : label(name);
const paletteKey = `portfolio.palette.${layout}`;
function initialPreference(parameter, storageKey, options, fallback) {
  const requested = new URL(location.href).searchParams.get(parameter);
  if (Object.hasOwn(options, requested)) return requested;
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(options, saved)) return saved;
  } catch {
    // The controls also work when local storage is unavailable.
  }
  return fallback;
}

function updateViewUrl(parameter, value, fallback) {
  if (location.protocol !== "https:" && location.protocol !== "http:") return;
  const url = new URL(location.href);
  const current = url.searchParams.get(parameter);
  if (current === value || (current === null && value === fallback)) return;
  url.searchParams.set(parameter, value);
  try {
    history.replaceState(history.state, "", url);
  } catch {
    // Some embedded previews restrict changes to the address bar.
  }
}

const activePalette = initialPreference("palette", paletteKey, palettes, "paper");
document.documentElement.dataset.tone = activePalette;
updateViewUrl("palette", activePalette, "paper");

document.getElementById("site-footer").innerHTML = `
  <div class="footer-inner">
    <details class="palette-picker">
      <summary aria-label="${label("Palette for Cover")}, ${paletteName(palettes[activePalette])}"><span class="palette-dot" aria-hidden="true"></span>${label("Palette")}</summary>
      <fieldset class="palette-menu"><legend class="visually-hidden">${label("Color palette for Cover")}</legend>
        ${Object.entries(palettes).map(([tone, name]) => `<label class="palette-option">
          <input type="radio" name="palette" value="${tone}" ${tone === activePalette ? "checked" : ""}>
          <span class="palette-swatch" data-tone="${tone}" aria-hidden="true"></span><span>${paletteName(name)}</span>
          <span class="palette-check" aria-hidden="true"></span></label>`).join("")}
      </fieldset>
    </details>
  </div>`;

const palettePicker = document.querySelector(".palette-picker");
const paletteToggle = palettePicker.querySelector("summary");
palettePicker.addEventListener("change", event => {
  const tone = event.target.value;
  if (!Object.hasOwn(palettes, tone)) return;
  document.documentElement.dataset.tone = tone;
  paletteToggle.setAttribute("aria-label", `${label("Palette for Cover")}, ${paletteName(palettes[tone])}`);
  try {
    localStorage.setItem(paletteKey, tone);
  } catch {
    // The live selection still applies for this visit.
  }
  updateViewUrl("palette", tone, "paper");
});
document.addEventListener("click", event => {
  if (palettePicker.open && !palettePicker.contains(event.target)) palettePicker.open = false;
});
palettePicker.addEventListener("keydown", event => {
  if (event.key === "Escape" && palettePicker.open) {
    palettePicker.open = false;
    paletteToggle.focus();
  }
});
palettePicker.addEventListener("focusout", event => {
  if (event.relatedTarget && !palettePicker.contains(event.relatedTarget)) palettePicker.open = false;
});

function thumbnail(project) {
  return `<span class="thumb"><img src="${asset(project, project.cover)}" alt="">
    ${project.video ? '<span class="video-mark" aria-hidden="true"><i></i></span>' : ""}</span>`;
}

function publicationTitleLink(work, className = "plain-title") {
  const url = work.website || work.preprint || work.paper;
  return `<a class="${className}" href="${url}">${work.paperTitle}</a>`;
}

function publicationCard(work) {
  const cinema = layout === "cinema";
  const action = cinema ? `data-select="${work.id}" aria-pressed="false"` : `data-project="${work.id}"`;
  return `<article class="${cinema ? "screen-choice" : "project-card"}" data-project="${work.id}">
    ${thumbnail(work)}
    <button type="button" class="card-preview" ${action} aria-label="Preview ${work.paperTitle}"></button>
    <span class="card-copy">${publicationTitleLink(work, "project-title")}<span class="project-field">${work.venue}</span></span>
    ${cinema ? '<span class="choice-mark" aria-hidden="true"></span>' : ""}
  </article>`;
}

function projectCard(work) {
  return `<button type="button" class="project-card" data-project="${work.id}" aria-label="View ${work.title}">
    ${thumbnail(work)}<span class="card-copy"><span class="project-title">${work.title}</span>
    <span class="project-field">${work.venue || work.field}</span></span>
  </button>`;
}

function heading(title) {
  return `<div class="section-heading"><h2 id="${title.toLowerCase().replaceAll(" ", "-")}-heading">${label(title)}</h2></div>`;
}

const authorProfiles = {
  "Zihan Guo": "https://www.zihan-guo.com/",
  "Shuzhe Zhang": "https://shuzhezhang.com/",
  "Muhan Li": "https://www.beyond-infinity.top/",
  "Peiyang Li": "https://www.linkedin.com/in/ben-li-b26b62283/",
  "Sam Kriegman": "https://skriegman.github.io/",
  "Yibin Wang": "https://wyb929.github.io/",
  "Jingxi Xu": "https://jxu.ai/",
  "Yinsen Jia": "https://yjia.net/",
  "Dongxiao Yang": "https://cn.linkedin.com/in/dongxiao-yang-027253228",
  "Patrick Meng": "https://pracsys.cs.rutgers.edu/members/patrick-meng/",
  "Xinyue Zhu": "https://xinyuezhu.com/",
  "Shuran Song": "https://shurans.github.io/",
  "Matei Ciocarlie": "https://roam.me.columbia.edu/people/matei-ciocarlie",
  "Zechen Xiong": "https://zechenxiong.com/",
  "Jialong Ning": "https://pigker.github.io/",
  "Li Yuan": "https://www.liam594c.com/",
  "Yufeng Su": "https://sites.utexas.edu/hutter/people/#:~:text=Yufeng%20Su",
  "Yitong Liu": "https://yl5185.wixsite.com/yitong-liu-portfolio",
  "Hod Lipson": "https://www.hodlipson.com/",
};

function byline(paper) {
  return paper.authors.map(name => {
    const label = name === "Zihan Guo" ? `<strong>${name}</strong>` : name;
    const marker = paper.coFirstAuthors?.includes(name)
      ? '<sup class="author-marker" aria-hidden="true">*</sup><span class="visually-hidden"> (co-first author)</span>'
      : "";
    const credit = label + marker;
    return authorProfiles[name] ? `<a href="${authorProfiles[name]}" target="_blank" rel="noopener noreferrer">${credit}</a>` : credit;
  }).join(", ");
}

function paperLinks(paper) {
  const links = [
    [paper.website, "Project page"],
    [paper.paper, "Paper"],
    [paper.videoUrl, "Video"],
    [paper.preprint, "arXiv"],
    [paper.demo, "Demo video"],
  ];
  return `<span class="paper-links">${links.filter(([url]) => url).map(([url, label]) => `<a href="${url}">${chinese ? labelsZh[label] || label : label}</a>`).join("")}</span>`;
}

function mediaButton(work) {
  return `<button type="button" class="media-button" data-project="${work.id}" aria-label="View ${work.title} ${work.video ? "video" : "image"}">${thumbnail(work)}</button>`;
}

const lowerLinks = '<a href="#news">Recent News</a><a href="#education">Education</a><a href="#projects">Projects</a>';
const lowerNav = `<nav class="lower-nav" aria-label="More sections">${lowerLinks}</nav>`;

function lowerSections(rowRenderer = projectCard) {
  return `<section class="news-section" id="news" tabindex="-1" aria-labelledby="recent-news-heading">
    ${heading("Recent News")}<ol class="news-list">
      ${recentNews.map(item => `<li><time datetime="${item.date}">${chinese ? item.date.slice(0, 4) + "年" + (item.date.length > 4 ? Number(item.date.slice(5, 7)) + "月" : "") : item.label}</time><p>${item.text}</p></li>`).join("")}
    </ol></section>
    <section class="education-section" id="education" tabindex="-1" aria-labelledby="education-heading">
      ${heading("Education")}<ul class="education-list">
        ${education.map(({school, degree, start, end, logo, url}) => `<li>
          <img src="assets/education/${logo}" width="44" height="44" alt="">
          <div><h3><a href="${url}">${school}</a></h3><p>${label(degree)}</p></div>
          <span class="education-years"><time datetime="${start}">${start}</time>–${end ? `<time datetime="${end}">${end}</time>` : label("Present")}</span>
        </li>`).join("")}
      </ul></section>
    <section class="projects-section" id="projects" tabindex="-1" aria-labelledby="projects-heading">
    ${heading("Projects")}<div class="project-list">${projects.map(work => rowRenderer(work)).join("")}</div>
  </section>`;
}

function renderIndex() {
  main.className = "page index-page";
  main.innerHTML = `
    <div class="first-screen">
    <section class="index-intro" aria-label="Introduction">
      <div class="identity"><div class="index-signature">${cn}</div><h1>Zihan Guo</h1></div>
      <div class="index-bio bio-copy">${bio}</div>
      ${profilePhoto}
    </section>
    <section id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}
      <div class="index-grid">${publications.map(publicationCard).join("")}</div>
    </section>
    <div class="front-foot">${scholarLink}${lowerNav}</div></div>${lowerSections()}`;
}

function renderFolio() {
  main.className = "page folio-page";
  main.innerHTML = `
    <div class="first-screen">
    <section class="folio-intro" aria-label="Introduction">
      <div class="folio-identity">${profilePhoto}<div class="folio-name">${cn}<h1>Zihan Guo</h1></div></div>
      <div class="folio-bio bio-copy">${bio}</div>
    </section>
    <section id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}
      <div class="folio-featured">
        ${publications.slice(0, 2).map(publicationCard).join("")}
      </div>
      <div class="folio-archive">${publications.slice(2).map(publicationCard).join("")}</div>
    </section><div class="front-foot">${scholarLink}${lowerNav}</div></div>${lowerSections()}`;
}

function minimalRow(work) {
  const title = work.paper
    ? publicationTitleLink(work)
    : `<button type="button" class="plain-title" data-project="${work.id}">${work.title}</button>`;
  return `<article class="plain-row"><div class="plain-entry"><div class="plain-meta">${work.venue || work.field}</div>
    <h3>${title}</h3></div>${mediaButton(work)}</article>`;
}

function plainIntroduction() {
  return `<section class="plain-intro" id="profile" aria-label="Introduction">${profilePhoto}
      <h1>Zihan Guo <span lang="zh-Hans">郭子涵</span></h1>
      <div class="bio-copy">${bio}</div></section>`;
}

function renderReel() {
  main.className = "page minimal-page reel-page";
  main.innerHTML = `<div class="first-screen">
    ${plainIntroduction()}<aside class="work-reel" aria-label="Publication reel" data-edge="fine">
      <div class="reel-media" aria-hidden="true"></div>
      <div class="reel-footer">
        <div class="reel-caption"><button class="reel-title" type="button"></button>
          <div class="reel-controls"><button type="button" class="reel-toggle">Pause</button><button type="button" class="reel-next" aria-label="Next publication video">Next</button></div></div>
        <fieldset class="reel-edges"><legend>Video edge</legend><div class="edge-choices"></div></fieldset>
      </div></aside>
    <section id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}<div class="plain-list">${publications.map(minimalRow).join("")}</div>
    </section><div class="front-foot">${scholarLink}</div></div>${lowerSections(minimalRow)}`;
}

function academicEntry(paper) {
  return `<article class="citation-row">${mediaButton(paper)}<div class="citation-copy">
    <h3>${publicationTitleLink(paper)}</h3>
    <p class="venue">${paper.venue}</p>
  </div></article>`;
}

function renderAcademic() {
  main.className = "page academic-page";
  main.innerHTML = `<div class="first-screen academic-spread">
    <section class="academic-profile" aria-label="Researcher profile">
      ${profilePhoto}
      <div class="academic-identity"><h1>Zihan Guo</h1>${cn}
        <div class="academic-profile-links">${authorLinks}</div></div>
      <div class="academic-bio profile-bio bio-copy">${bio}</div>
    </section>
    <section id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}<div class="citations">${publications.map(academicEntry).join("")}</div>
      <div class="front-foot">${scholarLink}</div>
    </section></div>${lowerSections()}`;
}

let selected = publications[0];
let film = null;
let wantsMotion = !reducedMotion.matches;
let filmOpener = null;
let filmLabel = null;
let transport = null;
let detailOpener = null;

function renderCinema() {
  main.className = "cinema-page";
  main.innerHTML = `
    <div class="first-screen cinema-layout">
    <section class="screen" aria-label="Project viewer">
      <div class="screen-picture"></div>
      <div class="screen-shade"></div>
      <div class="screen-identity"><div class="screen-person">${profilePhoto}<div class="screen-name"><h1>Zihan Guo</h1>${cn}</div></div>
        <div class="bio-copy">${bio}</div>
      </div>
      <div class="screen-controls">
        <span id="screen-title" aria-live="polite"></span>
        <div class="transport"><button type="button" class="film-toggle" aria-label="Pause video"></button>
          <button type="button" class="film-open">Details</button></div>
      </div>
    </section>
    <section class="screen-index" id="publications" tabindex="-1" aria-labelledby="publications-heading">
      ${heading("Publications")}
      <div class="screen-list">${publications.map(publicationCard).join("")}</div>
      <div class="front-foot">${scholarLink}${lowerNav}</div>
    </section></div>${lowerSections()}`;
  transport = main.querySelector(".film-toggle");
  filmOpener = main.querySelector(".film-open");
  filmLabel = main.querySelector("#screen-title");
  transport.addEventListener("click", () => {
    if (!film) return;
    wantsMotion = film.paused;
    if (wantsMotion) startFilm();
    else film.pause();
    updateTransport();
  });
  filmOpener.addEventListener("click", () => openProject(selected, filmOpener));
  chooseFilm(selected);
}

function updateTransport() {
  if (!transport) return;
  transport.hidden = !film;
  if (!film) return;
  const paused = film.paused;
  transport.classList.toggle("is-paused", paused);
  transport.setAttribute("aria-label", paused ? "Play video" : "Pause video");
  transport.title = transport.getAttribute("aria-label");
  transport.innerHTML = `<span aria-hidden="true" class="transport-icon"></span>`;
}

function startFilm() {
  if (film && wantsMotion && !dialog.open && !document.hidden) {
    film.play().catch(updateTransport);
  }
}

function chooseFilm(project) {
  selected = project;
  if (film) film.pause();
  const picture = main.querySelector(".screen-picture");
  const video = project.screenVideo || project.previewVideo || project.video;
  const cover = asset(project, project.screenCover || project.cover);
  const alt = project.screenAlt || project.alt;
  if (video) {
    picture.innerHTML = `<video muted loop playsinline preload="none" poster="${cover}" aria-label="${alt}"></video>`;
    film = picture.firstElementChild;
    film.muted = true;
    film.src = asset(project, video);
    film.addEventListener("play", updateTransport);
    film.addEventListener("pause", updateTransport);
    film.addEventListener("error", event => {
      if (event.currentTarget === film) {
        picture.innerHTML = `<img src="${cover}" alt="${alt}">`;
        film = null;
        updateTransport();
      }
    }, {once: true});
  } else {
    picture.innerHTML = `<img src="${asset(project, project.image || project.cover)}" alt="${alt}">`;
    film = null;
  }
  picture.dataset.project = project.id;
  filmLabel.textContent = project.title;
  for (const button of main.querySelectorAll("[data-select]")) {
    button.setAttribute("aria-pressed", String(button.dataset.select === project.id));
  }
  updateTransport();
  startFilm();
}

function showDetail(contents, opener, kind) {
  const alreadyOpen = dialog.open;
  if (!alreadyOpen) detailOpener = opener;
  clearHoverPreview();
  if (film) film.pause();
  dialog.querySelector("video")?.pause();
  dialog.className = `detail detail-${kind}`;
  dialog.innerHTML = contents;
  if (!alreadyOpen) {
    dialog.showModal();
    document.documentElement.classList.add("modal-open");
  }
  dialog.querySelector("[data-close]").focus({preventScroll: true});
  dialog.scrollTop = 0;
}

function closeButton() {
  return `<button type="button" class="detail-close" data-close aria-label="${label("Close")}">${closeIcon}</button>`;
}

function openProject(project, opener) {
  const media = project.video
    ? `<video src="${asset(project, project.video)}" poster="${asset(project, project.cover)}" controls muted playsinline preload="metadata" aria-label="${project.alt}"></video>`
    : `<img src="${asset(project, project.image || project.cover)}" alt="${project.alt}">`;
  showDetail(`
    <div class="detail-head"><span class="detail-label">${label(project.detailVenue || project.venue || project.field)}</span>${closeButton()}</div>
    <div class="detail-media">${media}</div>
    <div class="detail-text"><h2 id="detail-title">${project.paper ? publicationTitleLink(project) : project.title}</h2>
    ${project.authors ? `<p class="detail-authors">${byline(project)}</p>` : ""}
    <p>${project.text}</p>${project.paper ? paperLinks(project) : ""}
    ${project.creditHtml ? `<p class="media-credit">${project.creditHtml}</p>` : ""}</div>`, opener, "project");
  if (project.video && !reducedMotion.matches) dialog.querySelector("video").play().catch(() => {});
}

let hoverTimer;
let hoverVideo;
function clearHoverPreview() {
  clearTimeout(hoverTimer);
  if (!hoverVideo) return;
  hoverVideo.pause();
  hoverVideo.removeAttribute("src");
  hoverVideo.load();
  hoverVideo.remove();
  hoverVideo = null;
}

function enableHoverPreviews() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  for (const card of main.querySelectorAll(".project-card[data-project], .media-button[data-project]")) {
    const project = projectById.get(card.dataset.project);
    if (!project.video) continue;
    card.addEventListener("pointerenter", () => {
      if (!canHover.matches || reducedMotion.matches || dialog.open) return;
      clearHoverPreview();
      hoverTimer = setTimeout(() => {
        const thumb = card.querySelector(".thumb");
        const preview = document.createElement("video");
        hoverVideo = preview;
        preview.muted = true;
        preview.loop = true;
        preview.playsInline = true;
        preview.setAttribute("aria-hidden", "true");
        preview.addEventListener("playing", () => preview.classList.add("playing"), {once: true});
        preview.src = asset(project, project.previewVideo || project.video);
        thumb.append(preview);
        preview.play().catch(() => {});
      }, 220);
    });
    card.addEventListener("pointerleave", clearHoverPreview);
  }
}

function openAbout(opener) {
  showDetail(`
    <div class="detail-head"><span class="detail-label">${label("About")}</span>${closeButton()}</div>
    <div class="about-body"><img class="about-portrait" src="${portrait}" alt="${label("Zihan Guo outdoors")}">
      <div><div class="about-name">${cn}<h2 id="detail-title">Zihan Guo</h2></div>
      <div class="bio-copy">${bio}</div>
      ${authorLinks}</div></div>`, opener, "about");
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button?.hasAttribute("data-about")) openAbout(button);
  else if (button?.hasAttribute("data-project")) openProject(projectById.get(button.dataset.project), button);
  else if (button?.hasAttribute("data-select")) {
    chooseFilm(projectById.get(button.dataset.select));
    if (window.matchMedia("(max-width: 740px)").matches) {
      main.querySelector(".screen").scrollIntoView({block: "nearest", behavior: reducedMotion.matches ? "instant" : "smooth"});
    }
  } else if (button?.hasAttribute("data-close") || event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  dialog.querySelector("video")?.pause();
  dialog.replaceChildren();
  document.documentElement.classList.remove("modal-open");
  detailOpener?.focus({preventScroll: true});
  detailOpener = null;
  startFilm();
});
reducedMotion.addEventListener("change", event => {
  clearHoverPreview();
  wantsMotion = !event.matches;
  if (wantsMotion) startFilm();
  else film?.pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearHoverPreview();
    film?.pause();
  }
  else startFilm();
});

renderMinimalStudy();
enableHoverPreviews();
