"use strict";

const header = document.querySelector("#site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main > section[id]");
const smallScreen = window.matchMedia("(max-width: 1024px)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", () => {
  const opening = menuToggle.getAttribute("aria-expanded") === "false";
  setMenu(opening);
  if (opening) navigationLinks[0].focus();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".menu-toggle")) setMenu(false);
});

document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});

smallScreen.addEventListener("change", () => setMenu(false));

function updateNavigation() {
  header.classList.toggle("scrolled", window.scrollY > 32);
  const position = Math.min(window.innerHeight * .35, 260);
  let activeSection = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= position) activeSection = section;
  }

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    activeSection = sections[sections.length - 1];
  }

  for (const link of navigationLinks) {
    if (link.hash === "#" + activeSection.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

// The featured still changes on request, so visitors can spend time on each frame.
const featureButtons = [...document.querySelectorAll("[data-feature]")];
const frames = document.querySelectorAll(".hero-frame");
const heroImages = document.querySelector(".hero-images");
let featureIndex = 0;

function selectFeature(index) {
  featureIndex = (index + featureButtons.length) % featureButtons.length;
  const id = featureButtons[featureIndex].dataset.feature;
  const work = projects.find(project => project.id === id);
  if (!work) return;
  featureButtons.forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === featureIndex));
    if (frames[i]) frames[i].classList.toggle("is-current", i === featureIndex);
  });
  document.querySelector("#feature-name").textContent = work.title;
  document.querySelector("#feature-format").textContent = work.format;
}

featureButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectFeature(index));
  button.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    selectFeature(index + (event.key === "ArrowRight" ? 1 : -1));
    featureButtons[featureIndex].focus();
  });
});

const hero = document.querySelector(".hero");
let swipeStart;
hero.addEventListener("touchstart", event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

hero.addEventListener("touchend", event => {
  if (!swipeStart) return;
  const distance = event.changedTouches[0].clientX - swipeStart.clientX;
  const drift = event.changedTouches[0].clientY - swipeStart.clientY;
  if (Math.abs(distance) > 55 && Math.abs(distance) > 2 * Math.abs(drift)) {
    selectFeature(featureIndex + (distance < 0 ? 1 : -1));
  }
  swipeStart = null;
}, { passive: true });

// A small amount of depth in the opening still, without scroll hijacking.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  hero.addEventListener("pointermove", event => {
    if (reduceMotion.matches) return;
    const x = (event.clientX / window.innerWidth - .5) * -14;
    const y = (event.clientY / window.innerHeight - .5) * -10;
    heroImages.style.transform = "scale(1.022) translate(" + x + "px," + y + "px)";
  });
  hero.addEventListener("pointerleave", () => {
    heroImages.style.transform = "";
  });
}

// The local MP4 loads only when opened. Closing resets the video and sound.
const reel = document.querySelector("#reel");
const player = document.querySelector("#player");
const playerSource = document.querySelector("#player-source");
const playbackHelp = document.querySelector("#playback-help");

document.querySelector("[data-showreel]").addEventListener("click", () => {
  reel.showModal();
  playbackHelp.hidden = true;
  player.play().catch(error => {
    if (error.name === "NotSupportedError") playbackHelp.hidden = false;
  });
});

player.addEventListener("error", () => { playbackHelp.hidden = false; });
if (playerSource) {
  playerSource.addEventListener("error", () => { playbackHelp.hidden = false; });
}
reel.addEventListener("close", () => {
  player.pause();
  player.currentTime = 0;
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
});

function createExternalLink(label, url) {
  const link = document.createElement("a");
  link.className = "ext-link";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label + " ";
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(arrow);
  return link;
}

// Shared preview modal for released videos/posters, client work, and DigiRitual website builds.
const previewDialog = document.querySelector("#preview-dialog");
const previewMeta = document.querySelector("#preview-meta");
const previewTitle = document.querySelector("#preview-title");
const previewImage = document.querySelector("#preview-image");
const previewFrame = document.querySelector("#preview-frame");
const previewDesc = document.querySelector("#preview-desc");
const previewActions = document.querySelector("#preview-actions");

function openPreview(item) {
  previewMeta.textContent = item.meta || "";
  previewTitle.textContent = item.title || "";
  previewDesc.textContent = item.description || "";

  if (item.embedUrl) {
    previewImage.hidden = true;
    previewImage.removeAttribute("src");
    previewFrame.hidden = false;
    previewFrame.src = item.embedUrl;
  } else {
    previewFrame.hidden = true;
    previewFrame.src = "about:blank";
    previewImage.hidden = false;
    previewImage.src = item.image || "";
    previewImage.alt = (item.title || "Project") + " preview";
  }

  const linkNodes = (item.links || []).map(entry => createExternalLink(entry.label, entry.url));
  previewActions.replaceChildren(...linkNodes);

  if (!previewDialog.open) previewDialog.showModal();
  previewDialog.scrollTop = 0;
  previewDialog.querySelector("[data-close]").focus({ preventScroll: true });
}

previewDialog.addEventListener("close", () => {
  previewFrame.src = "about:blank";
  previewFrame.hidden = true;
});

function createPreviewButton(label, title, dark, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = dark ? "preview-btn preview-btn-dark" : "preview-btn";
  button.setAttribute("aria-haspopup", "dialog");
  button.textContent = label;
  button.setAttribute("aria-label", label + " for " + title);
  button.addEventListener("click", onClick);
  return button;
}

// Gallery and detail viewer share the same project data and filter order.
const gallery = document.querySelector("#gallery");
const filters = document.querySelectorAll("[data-filter]");
const projectDialog = document.querySelector("#project");
const projectImage = document.querySelector("#project-image");
const title = document.querySelector("#project-title");
const nextButton = document.querySelector(".next-project");
let visibleProjects = projects;
let viewingOrder = projects;
let activeProject;

function imagePath(name) {
  return "assets/images/" + name + ".webp";
}

function createCard(project) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "work-card";
  card.dataset.id = project.id;
  card.setAttribute("aria-haspopup", "dialog");
  card.setAttribute("aria-label", "View " + project.title + ", " + project.format + " concept");

  const image = document.createElement("img");
  image.src = imagePath(project.id);
  image.alt = project.alt;
  image.loading = "lazy";

  const caption = document.createElement("span");
  caption.className = "card-caption";
  const format = document.createElement("span");
  format.className = "micro";
  format.textContent = project.format;
  const name = document.createElement("strong");
  name.textContent = project.title;
  caption.append(format, name);

  const icon = document.createElement("span");
  icon.className = "open-icon";
  icon.setAttribute("aria-hidden", "true");
  card.append(image, caption, icon);
  card.addEventListener("click", () => showProject(project, visibleProjects));
  return card;
}

function applyFilter(category) {
  visibleProjects = projects.filter(project =>
    category === "all" || project.categories.includes(category)
  );
  filters.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });
  gallery.replaceChildren(...visibleProjects.map(createCard));
  const count = visibleProjects.length;
  document.querySelector("#gallery-status").textContent = count + (count === 1 ? " concept" : " concepts");
}

filters.forEach(button => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});
applyFilter("all");

function showProject(project, order) {
  if (!project) return;
  const wasOpen = projectDialog.open;
  activeProject = project;
  viewingOrder = order;
  title.textContent = project.title;
  document.querySelector("#project-format").textContent = project.format + " concept";
  projectImage.src = imagePath(project.detailImage || project.id);
  projectImage.alt = project.detailAlt || project.alt;
  document.querySelector("#project-idea").textContent = project.idea;
  document.querySelector("#film-role").textContent = project.film;
  document.querySelector("#digital-role").textContent = project.digital;
  nextButton.hidden = order.length < 2;
  if (!wasOpen) projectDialog.showModal();
  projectDialog.scrollTop = 0;
  if (!wasOpen) projectDialog.querySelector("[data-close]").focus({ preventScroll: true });
}

document.querySelector(".now-showing").addEventListener("click", () => {
  const id = featureButtons[featureIndex].dataset.feature;
  showProject(projects.find(project => project.id === id), projects);
});

nextButton.addEventListener("click", () => {
  const index = viewingOrder.indexOf(activeProject);
  showProject(viewingOrder[(index + 1) % viewingOrder.length], viewingOrder);
});

document.querySelector("#discuss-project").addEventListener("click", () => {
  projectDialog.close();
});

document.querySelectorAll("[data-concept]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    const target = projects.find(project => project.id === trigger.dataset.concept);
    showProject(target, projects);
  });
});

// Published & directed projects (from Agam Anand / RatnAgam Talkies PDF).
const releaseGrid = document.querySelector("#release-grid");
const releaseFilters = document.querySelectorAll("[data-release-filter]");
const releaseStatus = document.querySelector("#productions-status");

function createReleaseCard(item) {
  const card = document.createElement("article");
  card.className = "release-card";

  const media = document.createElement(item.previewImage ? "button" : "div");
  media.className = "card-media";

  if (item.previewImage) {
    media.type = "button";
    media.setAttribute("aria-label", "Enlarge image for " + item.title);
    media.setAttribute("aria-haspopup", "dialog");
    media.addEventListener("click", () => openPreview({
      title: item.title,
      meta: item.meta,
      description: item.description,
      image: item.previewImage,
      links: item.links
    }));
    const img = document.createElement("img");
    img.src = item.previewImage;
    img.alt = item.title + " preview";
    img.loading = "lazy";
    media.append(img);
  } else {
    const poster = document.createElement("div");
    poster.className = "card-poster";
    if (item.posterImage) {
      const bg = document.createElement("img");
      bg.className = "poster-bg";
      bg.src = item.posterImage;
      bg.alt = "";
      bg.loading = "lazy";
      poster.append(bg);
    }
    const kicker = document.createElement("span");
    kicker.className = "poster-kicker";
    kicker.textContent = item.posterKicker || item.meta;
    const posterTitle = document.createElement("strong");
    posterTitle.className = "poster-title";
    posterTitle.textContent = item.title;
    poster.append(kicker, posterTitle);
    media.append(poster);
  }

  const body = document.createElement("div");
  body.className = "release-body";

  const top = document.createElement("div");
  top.className = "release-top";

  const meta = document.createElement("p");
  meta.className = "release-meta";
  meta.textContent = item.meta;

  const heading = document.createElement("h3");
  heading.textContent = item.title;

  const desc = document.createElement("p");
  desc.className = "release-desc";
  desc.textContent = item.description;

  top.append(meta, heading, desc);
  body.append(top);

  const hasPreview = Boolean(item.embedUrl || item.previewImage);
  if ((item.tags && item.tags.length) || (item.links && item.links.length) || hasPreview) {
    const foot = document.createElement("div");
    foot.className = "release-foot";

    if (item.tags && item.tags.length) {
      const tagList = document.createElement("ul");
      tagList.className = "tag-list";
      for (const label of item.tags) {
        const li = document.createElement("li");
        li.textContent = label;
        tagList.append(li);
      }
      foot.append(tagList);
    }

    if ((item.links && item.links.length) || hasPreview) {
      const linkRow = document.createElement("div");
      linkRow.className = "release-links";
      if (hasPreview) {
        linkRow.append(createPreviewButton(item.embedUrl ? "Play preview" : "Preview", item.title, true, () => {
          openPreview({
            title: item.title,
            meta: item.meta,
            description: item.description,
            image: item.previewImage,
            embedUrl: item.embedUrl,
            links: item.links
          });
        }));
      }
      for (const entry of item.links || []) {
        linkRow.append(createExternalLink(entry.label, entry.url));
      }
      foot.append(linkRow);
    }

    body.append(foot);
  }

  card.append(media, body);
  return card;
}

// Keep long collections compact while preserving the active filter.
function renderCollection(grid, status, items, render, noun) {
  const limit = 6;
  const button = grid.parentElement.querySelector('button[aria-controls="' + grid.id + '"]')
    || document.createElement("button");
  button.type = "button";
  button.className = "pill collection-toggle";
  button.setAttribute("aria-controls", grid.id);
  grid.after(button);
  button.hidden = items.length <= limit;
  const total = items.length + " " + noun + (items.length === 1 ? "" : "s");

  function display(expanded) {
    const count = expanded ? items.length : Math.min(limit, items.length);
    grid.replaceChildren(...items.slice(0, count).map(render));
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show fewer " + noun + "s" : "Show all " + total;
    status.textContent = "Showing " + count + " of " + total;
  }
  button.onclick = () => {
    const expand = button.getAttribute("aria-expanded") !== "true";
    display(expand);
    const destination = expand ? grid.children[limit] : button;
    destination.tabIndex = expand ? -1 : 0;
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ block: expand ? "start" : "center" });
  };
  display(false);
}

function applyReleaseFilter(category) {
  const items = releasedProjects.filter(item => category === "all" || item.category === category);
  releaseFilters.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.releaseFilter === category));
  });
  renderCollection(releaseGrid, releaseStatus, items, createReleaseCard, "project");
}

releaseFilters.forEach(button => {
  button.addEventListener("click", () => applyReleaseFilter(button.dataset.releaseFilter));
});
document.querySelector('[data-release-filter="all"]').textContent = "All projects (" + releasedProjects.length + ")";
applyReleaseFilter("all");

// DigiRitual client work showcase (extracted from digiritual.com).
const clientGrid = document.querySelector("#client-grid");
const clientFilters = document.querySelectorAll("[data-client-filter]");
const clientStatus = document.querySelector("#clients-status");

function createClientCard(client) {
  const card = document.createElement("article");
  card.className = "client-card";

  const media = document.createElement("div");
  if (client.campaign) {
    const { title, artwork } = client.campaign;
    media.className = "client-media campaign-art";
    for (const { src, alt } of artwork) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Enlarge " + alt);
      button.setAttribute("aria-haspopup", "dialog");
      const image = document.createElement("img");
      image.src = src;
      image.alt = alt;
      image.loading = "lazy";
      button.append(image);
      button.addEventListener("click", () => openPreview({
        title, meta: "DigiRitual · Campaign artwork", description: alt, image: src
      }));
      media.append(button);
    }
  } else if (client.previewImage) {
    media.className = "client-media is-photo";
    const shot = document.createElement("img");
    shot.className = "client-shot";
    shot.src = client.previewImage;
    shot.alt = client.name + " website and brand preview";
    shot.loading = "lazy";
    media.append(shot);

    if (client.logo) {
      const badge = document.createElement("div");
      badge.className = "client-logo-badge";
      const logoImg = document.createElement("img");
      logoImg.src = client.logo;
      logoImg.alt = "";
      logoImg.loading = "lazy";
      badge.append(logoImg);
      media.append(badge);
    }
  } else {
    media.className = "client-media is-logo";
    const logoImg = document.createElement("img");
    logoImg.className = "client-logo-img";
    logoImg.src = client.logo;
    logoImg.alt = client.name + " logo";
    logoImg.loading = "lazy";
    media.append(logoImg);
  }

  const body = document.createElement("div");
  body.className = "client-body";

  const head = document.createElement("div");
  head.className = "client-card-head";

  const sector = document.createElement("p");
  sector.className = "client-sector";
  sector.textContent = client.sector;

  const name = document.createElement("h3");
  name.textContent = client.campaign?.title || client.name;

  const services = document.createElement("p");
  services.textContent = client.services;

  head.append(sector, name, services);
  body.append(head);

  const actions = document.createElement("div");
  actions.className = "client-actions";

  if (client.previewImage) {
    const links = [];
    if (client.websiteUrl) links.push({ label: "Visit website", url: client.websiteUrl });
    if (client.extraLink) links.push(client.extraLink);
    for (const s of client.socials || []) links.push(s);
    actions.append(createPreviewButton("Preview", client.name, false, () => {
      openPreview({
        title: client.name,
        meta: client.sector + " · DigiRitual Client",
        description: client.services,
        image: client.previewImage,
        links
      });
    }));
  }

  if (client.websiteUrl) {
    actions.append(createExternalLink("Visit website", client.websiteUrl));
  }
  if (client.extraLink) {
    actions.append(createExternalLink(client.extraLink.label, client.extraLink.url));
  }

  const hasSocials = Boolean(client.socials && client.socials.length);
  if (actions.children.length || hasSocials) {
    const foot = document.createElement("div");
    foot.className = "client-foot";
    if (actions.children.length) foot.append(actions);
    if (hasSocials) {
      const socialRow = document.createElement("div");
      socialRow.className = "client-socials";
      socialRow.setAttribute("aria-label", client.name + " social media");
      for (const s of client.socials) {
        const pill = document.createElement("a");
        pill.className = "social-pill";
        pill.href = s.url;
        pill.target = "_blank";
        pill.rel = "noopener noreferrer";
        pill.setAttribute("aria-label", client.name + " on " + s.label);
        pill.textContent = s.label + " ";
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        pill.append(arrow);
        socialRow.append(pill);
      }
      foot.append(socialRow);
    }
    body.append(foot);
  }
  card.append(media, body);
  return card;
}

function applyClientFilter(category) {
  const items = clientWork.filter(client => category === "all" || client.category === category);
  clientFilters.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.clientFilter === category));
  });
  renderCollection(clientGrid, clientStatus, items, createClientCard, "client");
}

clientFilters.forEach(button => {
  button.addEventListener("click", () => applyClientFilter(button.dataset.clientFilter));
});
document.querySelector('[data-client-filter="all"]').textContent = "All clients (" + clientWork.length + ")";
applyClientFilter("all");

// Websites & UI platforms developed by DigiRitual (from digiritual.com/website_design).
const webGrid = document.querySelector("#web-grid");
const webFilters = document.querySelectorAll("[data-web-filter]");
const webStatus = document.querySelector("#websites-status");

function createWebCard(build) {
  const card = document.createElement("article");
  card.className = "web-card";

  const media = document.createElement("div");
  media.className = "web-media";
  const img = document.createElement("img");
  img.src = build.image;
  img.alt = build.title + " website screenshot";
  img.loading = "lazy";
  media.append(img);

  if (build.isLive) {
    const badge = document.createElement("span");
    badge.className = "media-badge is-live";
    badge.textContent = "Live site";
    media.append(badge);
  }

  const body = document.createElement("div");
  body.className = "web-body";

  const top = document.createElement("div");
  top.className = "web-top";

  const cat = document.createElement("p");
  cat.className = "client-sector";
  cat.textContent = build.category;

  const titleEl = document.createElement("h3");
  titleEl.textContent = build.title;

  const desc = document.createElement("p");
  desc.textContent = build.description;

  top.append(cat, titleEl, desc);

  const actions = document.createElement("div");
  actions.className = "web-actions";
  const linkLabel = build.isLive ? "Visit live site"
    : build.url.endsWith("/website_design") ? "Browse design gallery" : "Open interactive demo";
  actions.append(createPreviewButton("Preview", build.title, true, () => {
    openPreview({
      title: build.title,
      meta: build.category + (build.isLive ? " · Live Client Build" : " · DigiRitual Web Build"),
      description: build.description,
      image: build.image,
      links: [{ label: linkLabel, url: build.url }]
    });
  }));
  actions.append(createExternalLink(linkLabel, build.url));

  body.append(top, actions);
  card.append(media, body);
  return card;
}

function applyWebFilter(category) {
  const items = webBuilds.filter(build => {
    if (category === "all") return true;
    if (category === "live") return build.isLive;
    return build.sectorGroup === category;
  });
  webFilters.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.webFilter === category));
  });
  renderCollection(webGrid, webStatus, items, createWebCard, "website build");
}

webFilters.forEach(button => {
  button.addEventListener("click", () => applyWebFilter(button.dataset.webFilter));
});
document.querySelector('[data-web-filter="all"]').textContent = "All builds (" + webBuilds.length + ")";
document.querySelector('[data-web-filter="live"]').textContent = "Live sites (" + webBuilds.filter(build => build.isLive).length + ")";
applyWebFilter("all");

// Each service has a corresponding still. Native details provide keyboard support.
const services = document.querySelectorAll(".service-list details");
const serviceImage = document.querySelector("#service-image");
services.forEach(service => {
  service.addEventListener("toggle", () => {
    if (!service.open) return;
    services.forEach(other => {
      if (other !== service) other.open = false;
    });
    serviceImage.src = imagePath(service.dataset.image);
    serviceImage.alt = service.dataset.alt;
  });
});

function setupShorts(card) {
  const clipIds = ["huda-beauty-ai", "liberty-tax", "bm-electrical", "lumara-viso", "apexum-rx-serum"];
  const clips = clipIds.map(id => releasedProjects.find(project => project.id === id)).filter(Boolean);
  if (!clips.length) return;
  card.hidden = false;
  const video = card.querySelector("video");
  const source = card.querySelector(".shorts-caption a");
  const toggle = card.querySelector(".shorts-toggle");
  const sound = card.querySelector(".shorts-sound");
  const stage = card.querySelector(".shorts-stage");
  let index = 0;
  let visible = false;
  let paused = reduceMotion.matches;
  let start;

  function syncPlayback() {
    if (!visible || document.hidden || paused || document.querySelector("dialog[open]")) {
      video.pause();
      return;
    }
    video.play().catch(error => {
      if (error.name !== "AbortError") toggle.textContent = "Play";
    });
  }

  function select(step) {
    index = (index + step + clips.length) % clips.length;
    const { id, title, links, previewImage } = clips[index];
    video.poster = previewImage;
    video.src = "assets/shorts/" + id + ".mp4";
    video.setAttribute("aria-label", title);
    source.href = links[0].url;
    const meta = document.createElement("span");
    meta.textContent = (index + 1) + " / " + clips.length + " · View original ↗";
    source.replaceChildren(title, meta);
    toggle.textContent = "Play";
    syncPlayback();
  }

  sound.addEventListener("click", () => {
    video.muted = !video.muted;
    syncPlayback();
  });
  video.addEventListener("volumechange", () => {
    sound.textContent = video.muted ? "Unmute" : "Mute";
  });
  video.addEventListener("playing", () => { toggle.textContent = "Pause"; });
  video.addEventListener("pause", () => { toggle.textContent = "Play"; });
  video.addEventListener("ended", () => select(1));
  video.addEventListener("error", () => { toggle.textContent = "Retry"; });
  toggle.addEventListener("click", () => {
    paused = !video.paused;
    if (video.error) video.load();
    syncPlayback();
  });
  card.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => select(Number(button.dataset.step)));
  });
  card.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      select(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.target.closest("button")) return;
    stage.setPointerCapture(event.pointerId);
    start = event;
  });
  stage.addEventListener("pointercancel", () => { start = null; });
  stage.addEventListener("pointerup", event => {
    if (start?.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) select(dx < 0 ? 1 : -1);
  });
  document.addEventListener("visibilitychange", syncPlayback);
  const dialogs = new MutationObserver(syncPlayback);
  document.querySelectorAll("dialog").forEach(dialog => dialogs.observe(dialog, { attributeFilter: ["open"] }));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) video.preload = "metadata";
    syncPlayback();
  }).observe(stage);
  select(0);
}
setupShorts(document.querySelector(".shorts"));
