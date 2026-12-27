/* ==========================================================
   Danilo C. Francisco — Simple Portfolio Scripts
   Theme toggle, mobile menu, scrollspy, cert modal, copy email & mailto form
   ========================================================== */

(() => {
  const html = document.documentElement;
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const printBtn = document.getElementById("printBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailAddress = document.getElementById("emailAddress");
  const contactForm = document.getElementById("contactForm");
  const toast = document.getElementById("toast");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) currentYear.textContent = new Date().getFullYear();

  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  // Theme toggle
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "dark" || saved === "light") {
    html.setAttribute("data-theme", saved);
  }
  themeToggle?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Print CV
  printBtn?.addEventListener("click", () => window.print());

  // Mobile menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlight
  const sections = document.querySelectorAll("section[id]");
  const anchors = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && anchors.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id;
          anchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // Certificate modal
  const modal = document.getElementById("certModal");
  const modalClose = document.getElementById("certModalClose");
  const modalMedia = document.getElementById("certModalMedia");
  const modalTitle = document.getElementById("certModalTitle");
  const modalIssuer = document.getElementById("certModalIssuer");
  const modalDesc = document.getElementById("certModalDesc");

  function openModal(card) {
    if (!modal) return;
    const { certTitle, certIssuer, certDesc, certImg } = card.dataset;
    modalTitle.textContent = certTitle || "";
    modalIssuer.textContent = certIssuer || "";
    modalDesc.textContent = certDesc || "";
    modalMedia.innerHTML = "";
    if (certImg) {
      const img = document.createElement("img");
      img.src = certImg;
      img.alt = certTitle || "Certificate";
      modalMedia.appendChild(img);
    } else {
      modalMedia.textContent = "No certificate image attached yet.";
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".cert-card").forEach((c) => {
    c.addEventListener("click", () => openModal(c));
  });
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Copy email
  copyEmailBtn?.addEventListener("click", async () => {
    const email = emailAddress.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied: ${email}`);
    } catch {
      showToast("Select and copy the email manually.");
    }
  });

  // Contact form -> mailto:
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("messageSubject").value.trim();
    const body = document.getElementById("messageBody").value.trim();
    if (!name || !email || !subject || !body) {
      showToast("Please complete all fields.");
      return;
    }
    const to = emailAddress.textContent.trim();
    const fullBody = `${body}\n\n---\nFrom: ${name}\nEmail: ${email}`;
    window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(fullBody)}`;
    showToast("Opening email app...");
  });
})();
