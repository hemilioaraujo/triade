/**
 * Catálogo de vídeos do YouTube da Banda Tríade.
 * Edite os campos `title` e `subtitle` abaixo sempre que quiser atualizar os rótulos provisórios.
 */
const TRIADE_VIDEOS = [
  {
    id: "O-vliLYLSmY",
    title: "Caleidoscópio",
    subtitle: "Banda Tríade • Registro ao vivo",
  },
  {
    id: "_-xJcaGdVTg",
    title: "Sessão ao Vivo #02 (Título provisório)",
    subtitle: "Banda Tríade • YouTube",
  },
  {
    id: "MCpE7WP81sI",
    title: "Sessão ao Vivo #03 (Título provisório)",
    subtitle: "Banda Tríade • YouTube",
  },
  {
    id: "95wl4t6XTOs",
    title: "Black Night / California Dreamin'",
    subtitle: "Medley • Banda Tríade ao vivo",
  },
  {
    id: "OQHAMiiT8jY",
    title: "Avohai (Registro #01)",
    subtitle: "Banda Tríade • Versão ao vivo",
  },
  {
    id: "cXmjiMTvb6U",
    title: "Highway to Hell",
    subtitle: "Banda Tríade • Clássico ao vivo",
  },
  {
    id: "36TBUbzEKLY",
    title: "Revelação",
    subtitle: "Banda Tríade • Releitura ao vivo",
  },
  {
    id: "m8E4IjC-Ms4",
    title: "Avohai (Registro #02)",
    subtitle: "Banda Tríade • Versão ao vivo",
  },
  {
    id: "rNt9kVKM4u8",
    title: "Maluco Beleza / Tente Outra Vez",
    subtitle: "Medley Raul Seixas • Banda Tríade",
  },
  {
    id: "zTa5guuJMqQ",
    title: "Simple Man",
    subtitle: "Banda Tríade • Clássico ao vivo",
  },
  {
    id: "1DaH-kuGhWE",
    title: "O Calibre",
    subtitle: "Banda Tríade • Rock Nacional ao vivo",
  },
  {
    id: "uoM6NAXLeY4",
    title: "Cocaine",
    subtitle: "Banda Tríade • Clássico ao vivo",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  initMediaTabs();
  initVideoTheater();
  initPhotoLightbox();
});

/* ==========================================================================
   Tabs (Vídeos <-> Fotos)
   ========================================================================== */
function initMediaTabs() {
  const tabsRoot = document.getElementById("media-tabs");
  const tabButtons = Array.from(document.querySelectorAll("[role='tab'][data-tab]"));
  const panelVideos = document.getElementById("panel-videos");
  const panelPhotos = document.getElementById("panel-photos");
  const openVideosTriggers = document.querySelectorAll("[data-open-videos]");

  if (!tabsRoot || !tabButtons.length || !panelVideos || !panelPhotos) return;

  const panels = {
    videos: panelVideos,
    photos: panelPhotos,
  };

  let activeTab = "videos";

  const switchTab = (nextTab) => {
    if (!panels[nextTab] || nextTab === activeTab) return;
    activeTab = nextTab;

    tabsRoot.setAttribute("data-active-tab", nextTab);

    tabButtons.forEach((btn) => {
      const selected = btn.getAttribute("data-tab") === nextTab;
      btn.setAttribute("aria-selected", String(selected));
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (key === nextTab) {
        panel.hidden = false;
        panel.classList.add("is-entering");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            panel.classList.remove("is-entering");
          });
        });
      } else {
        panel.hidden = true;
        panel.classList.remove("is-entering");
      }
    });
  };

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      if (target) switchTab(target);
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextIndex = (index + (event.key === "ArrowRight" ? 1 : -1) + tabButtons.length) % tabButtons.length;
      const nextBtn = tabButtons[nextIndex];
      const nextTab = nextBtn.getAttribute("data-tab");
      nextBtn.focus();
      if (nextTab) switchTab(nextTab);
    });
  });

  openVideosTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => switchTab("videos"));
  });
}

/* ==========================================================================
   YouTube Theater & Playlist
   ========================================================================== */
function initVideoTheater() {
  const stageFrame = document.getElementById("video-stage-frame");
  const playlistEl = document.getElementById("video-playlist");
  const kickerEl = document.getElementById("video-stage-kicker");
  const titleEl = document.getElementById("video-stage-title");
  const subtitleEl = document.getElementById("video-stage-subtitle");
  const counterEl = document.getElementById("video-stage-counter");

  if (!stageFrame || !playlistEl || !TRIADE_VIDEOS.length) return;

  let currentIndex = 0;

  const formatIndex = (idx) => String(idx + 1).padStart(2, "0");
  const totalFormatted = String(TRIADE_VIDEOS.length).padStart(2, "0");

  const updateMeta = (index, playing) => {
    const video = TRIADE_VIDEOS[index];
    if (!video) return;
    if (kickerEl) kickerEl.textContent = playing ? "Reproduzindo agora" : "Selecionado no palco";
    if (titleEl) titleEl.textContent = video.title;
    if (subtitleEl) subtitleEl.textContent = video.subtitle;
    if (counterEl) counterEl.textContent = `${formatIndex(index)} / ${totalFormatted}`;
  };

  const mountEmbed = (index, autoplay = true) => {
    const video = TRIADE_VIDEOS[index];
    if (!video) return;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${autoplay ? 1 : 0}&rel=0`;
    iframe.title = `${video.title} — Banda Tríade`;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    stageFrame.replaceChildren(iframe);
    updateMeta(index, true);
  };

  const selectVideo = (index, shouldPlay) => {
    currentIndex = index;

    playlistEl.querySelectorAll(".video-item").forEach((item, idx) => {
      if (idx === index) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    if (shouldPlay) {
      mountEmbed(index, true);
    } else {
      updateMeta(index, false);
    }
  };

  // Wire initial facade button already present in HTML
  const initialFacade = document.getElementById("video-facade-btn");
  initialFacade?.addEventListener("click", () => {
    mountEmbed(currentIndex, true);
  });

  // Render playlist items
  const fragment = document.createDocumentFragment();
  TRIADE_VIDEOS.forEach((video, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "video-item";
    btn.setAttribute("role", "listitem");
    if (index === 0) btn.setAttribute("aria-current", "true");

    const num = formatIndex(index);

    const idxSpan = document.createElement("span");
    idxSpan.className = "video-item-index";
    idxSpan.textContent = num;

    const thumbWrap = document.createElement("span");
    thumbWrap.className = "video-thumb";
    const img = document.createElement("img");
    img.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    thumbWrap.appendChild(img);

    const infoSpan = document.createElement("span");
    infoSpan.className = "video-item-info";
    const titleSpan = document.createElement("span");
    titleSpan.className = "video-item-title";
    titleSpan.textContent = video.title;
    const subSpan = document.createElement("span");
    subSpan.className = "video-item-sub";
    subSpan.textContent = video.subtitle;
    infoSpan.append(titleSpan, subSpan);

    btn.append(idxSpan, thumbWrap, infoSpan);
    btn.addEventListener("click", () => {
      selectVideo(index, true);
    });

    fragment.appendChild(btn);
  });

  playlistEl.replaceChildren(fragment);
  updateMeta(0, false);
}

/* ==========================================================================
   Photo Lightbox (with keyboard & swipe gesture)
   ========================================================================== */
function initPhotoLightbox() {
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxStage = document.getElementById("lightbox-stage");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const photoCards = Array.from(document.querySelectorAll("#photos-grid .photo-card"));

  if (!lightbox || !lightboxImg || !photoCards.length) return;

  const photos = photoCards.map((card) => {
    const img = card.querySelector("img");
    return {
      src: img?.getAttribute("src") || "",
      alt: img?.getAttribute("alt") || "",
    };
  });

  let currentIndex = 0;
  let lastTrigger = null;

  const renderPhoto = (index) => {
    const total = photos.length;
    currentIndex = (index + total) % total;
    const photo = photos[currentIndex];

    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    if (lightboxCaption) lightboxCaption.textContent = photo.alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger || null;
    renderPhoto(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeBtn?.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    }
  };

  photoCards.forEach((card, index) => {
    card.addEventListener("click", () => openLightbox(index, card));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => renderPhoto(currentIndex - 1));
  nextBtn?.addEventListener("click", () => renderPhoto(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target === lightboxStage) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") renderPhoto(currentIndex + 1);
  });

  // Swipe support with velocity check & multi-touch guard
  let activePointerId = null;
  let startX = 0;
  let startTime = 0;

  lightboxStage?.addEventListener("pointerdown", (event) => {
    if (activePointerId !== null) return;
    activePointerId = event.pointerId;
    startX = event.clientX;
    startTime = Date.now();
  });

  lightboxStage?.addEventListener("pointerup", (event) => {
    if (event.pointerId !== activePointerId) return;
    const deltaX = event.clientX - startX;
    const elapsed = Math.max(1, Date.now() - startTime);
    const velocity = Math.abs(deltaX) / elapsed;
    activePointerId = null;

    if (Math.abs(deltaX) >= 48 || velocity > 0.11) {
      if (deltaX < 0) {
        renderPhoto(currentIndex + 1);
      } else {
        renderPhoto(currentIndex - 1);
      }
    }
  });

  lightboxStage?.addEventListener("pointercancel", () => {
    activePointerId = null;
  });
}
