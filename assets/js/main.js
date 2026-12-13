/* ==========================================================================
   CONECTAMAIS — INTERACTIVE NAVIGATION, SUBMENUS, FAQ & FORMS
   ========================================================================== */

(function () {
  "use strict";

  // 1. Sticky Header Shadow
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Desktop Accessible Dropdown Submenus (click + Escape + outside click)
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = item.classList.contains("open");
      dropdownItems.forEach((other) => {
        other.classList.remove("open");
        const btn = other.querySelector(".nav-link");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        const btn = item.querySelector(".nav-link");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        const btn = item.querySelector(".nav-link");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  // 3. Mobile Drawer & Mobile Submenu Accordions
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".mobile-sub-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const open = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 4. FAQ Accordions
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // 5. Corporate Contact Form (WhatsApp + Confirmation)
  const corpForm = document.getElementById("corporate-contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (corpForm) {
    corpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = (corpForm.querySelector('[name="nome"]')?.value || "").trim();
      const empresa = (corpForm.querySelector('[name="empresa"]')?.value || "").trim();
      const email = (corpForm.querySelector('[name="email"]')?.value || "").trim();
      const pilar = (corpForm.querySelector('[name="pilar"]')?.value || "").trim();
      const mensagem = (corpForm.querySelector('[name="mensagem"]')?.value || "").trim();

      const texto = [
        `Olá! Meu nome é ${nome}${empresa ? ` (${empresa})` : ""}.`,
        `Tenho interesse na área: ${pilar}.`,
        email ? `E-mail: ${email}` : "",
        mensagem ? `Detalhes: ${mensagem}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/5541988764721?text=${encodeURIComponent(texto)}`;

      if (formFeedback) {
        formFeedback.innerHTML =
          `Mensagem preparada com sucesso! ` +
          `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#0b512e;">Clique aqui para abrir no WhatsApp (41) 98876-4721</a> ` +
          `ou envie diretamente para <a href="mailto:info@conectamais.digital?subject=${encodeURIComponent("Contato Conectamais — " + pilar)}&body=${encodeURIComponent(texto)}" style="text-decoration:underline;color:#0b512e;">info@conectamais.digital</a>.`;
        formFeedback.classList.add("show");
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 6. Privacy / Analytics Consent Banner
  const CONSENT_KEY = "conectamais_analytics_consent_v1";
  const banner = document.getElementById("consent-banner");
  const acceptBtn = document.getElementById("consent-accept");
  const essentialBtn = document.getElementById("consent-essential");
  const reviewBtn = document.getElementById("review-consent-btn");

  const showBanner = () => {
    if (banner) banner.classList.add("show");
  };
  const hideBanner = () => {
    if (banner) banner.classList.remove("show");
  };

  if (banner && !localStorage.getItem(CONSENT_KEY)) {
    showBanner();
  }

  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "accepted");
      hideBanner();
    });
  }

  if (essentialBtn) {
    essentialBtn.addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "essential");
      hideBanner();
    });
  }

  if (reviewBtn) {
    reviewBtn.addEventListener("click", () => {
      localStorage.removeItem(CONSENT_KEY);
      showBanner();
      if (!banner) {
        alert("Sua preferência de Analytics foi redefinida. Na próxima visita ao site você poderá escolher novamente.");
      }
    });
  }

  // 7. Animated Neural Network Canvas in Hero Stage
  const neuralCanvas = document.getElementById("hero-neural-canvas");
  if (neuralCanvas && neuralCanvas.getContext) {
    const ctx = neuralCanvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [];
    const NODE_COUNT = 68;
    const LINK_DIST = 155;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = neuralCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      neuralCanvas.width = Math.max(1, Math.floor(w * dpr));
      neuralCanvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.25 + Math.random() * 0.45;
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.4 + Math.random() * 2.1,
          color: i % 2 === 0 ? "rgba(34, 211, 238, 0.85)" : "rgba(168, 127, 251, 0.85)"
        });
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);

      // Connect nearby neural nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.34;
            ctx.strokeStyle = `rgba(126, 227, 242, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    };

    resize();
    seedNodes();
    drawFrame();
    window.addEventListener("resize", () => {
      resize();
      seedNodes();
      if (reducedMotion) drawFrame();
    });
  }
})();
