function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".menu-toggle");
  const links = header.querySelector(".header-links");
  const mobile = window.matchMedia("(max-width: 900px)");

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
  }

  function resetMenu() {
    const focusInLinks = links.contains(document.activeElement);
    const focusOnToggle = document.activeElement === toggle;
    setOpen(false);
    toggle.hidden = !mobile.matches;
    if (mobile.matches && focusInLinks) toggle.focus();
    if (!mobile.matches && focusOnToggle) links.querySelector("a").focus();
  }

  resetMenu();
  mobile.addEventListener("change", resetMenu);
  toggle.addEventListener("click", () => setOpen(!isOpen()));

  document.addEventListener("click", (event) => {
    if (isOpen() && !toggle.contains(event.target)) setOpen(false);
  });

  document.addEventListener("focusin", (event) => {
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initLightbox() {
  const lightbox = document.querySelector("#image-lightbox");

  if (!lightbox) return;

  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const closeButton = lightbox.querySelector(".lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const image = link.querySelector("img");
      if (!image) return;

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

initNavigation();
initLightbox();
