document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerLinks = document.querySelectorAll("[data-drawer-link]");
  const navLinks = document.querySelectorAll("[data-nav-section]");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Header glass state on scroll
     ------------------------------------------------------------------------ */
  const syncHeaderScroll = () => {
    if (!header) return;
    header.dataset.scrolled = window.scrollY > 36 ? "true" : "false";
  };

  syncHeaderScroll();
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */
  let lastFocusedBeforeDrawer = null;

  const setDrawerOpen = (open) => {
    if (!drawer || !drawerBackdrop || !menuToggle) return;

    if (open) {
      lastFocusedBeforeDrawer = document.activeElement;
    }

    drawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    drawerBackdrop.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("modal-open", open);

    if (open) {
      drawerClose?.focus({ preventScroll: true });
    } else if (lastFocusedBeforeDrawer instanceof HTMLElement) {
      lastFocusedBeforeDrawer.focus({ preventScroll: true });
      lastFocusedBeforeDrawer = null;
    }
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = drawer?.classList.contains("is-open");
    setDrawerOpen(!isOpen);
  });

  drawerClose?.addEventListener("click", () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Active Nav Link Observer
     ------------------------------------------------------------------------ */
  const sections = ["inicio", "sobre", "integrantes", "midia", "contato"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute("data-nav-section") === activeId;
            if (matches) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Contained Once-Only Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");

  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
      );

      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.setAttribute("data-visible", "true"));
    }
  }

  /* ------------------------------------------------------------------------
     Copy Email Action
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      btn.textContent = "Copiado!";
      btn.setAttribute("data-copied", "true");

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.textContent = "Copiar";
        btn.removeAttribute("data-copied");
      }, 2000);
    });
  });
});
