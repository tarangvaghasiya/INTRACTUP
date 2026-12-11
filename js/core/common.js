document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Guarantee visibility immediately on pages without the entrance overlay */
  if (!document.getElementById("entranceOverlay")) {
    body.classList.add("is-entered");
  }

  /* ---------------------------------------------------------
     1. THEME TOGGLE (DEFAULT LIGHT: BROWN / LIGHT BROWN / WHITE)
     --------------------------------------------------------- */
  const themeToggle = document.getElementById("themeToggle");
  try {
    const savedTheme = localStorage.getItem("interactup_theme_v2");
    if (savedTheme === "light" || savedTheme === "dark") {
      html.setAttribute("data-theme", savedTheme);
    } else {
      html.setAttribute("data-theme", "light");
    }
  } catch (e) {
    if (!html.getAttribute("data-theme")) html.setAttribute("data-theme", "light");
  }

  themeToggle?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem("interactup_theme_v2", next);
    } catch (e) {}
    themeToggle.classList.remove("is-switching");
    void themeToggle.offsetWidth;
    themeToggle.classList.add("is-switching");
  });

  /* ---------------------------------------------------------
     1B. AUTOMATIC ACTIVE PAGE INDICATOR (NAVBAR, DRAWER & FOOTER)
     --------------------------------------------------------- */
  const currentFile = (() => {
    const seg = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
    return seg.includes(".") ? seg.toLowerCase() : (seg === "interactup" ? "index.html" : `${seg.toLowerCase()}.html`);
  })();

  document.querySelectorAll(".nav-links a, .drawer-link, .footer-links a").forEach((link) => {
    const rawHref = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (!rawHref) return;
    const hrefFile = rawHref.split("/").filter(Boolean).pop() || "";
    const isMatch = hrefFile === currentFile || (currentFile === "index.html" && (hrefFile === "" || hrefFile === "index.html"));
    if (isMatch) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  /* ---------------------------------------------------------
     4. INTERACTIVE CHAT-THEMED LIVING BACKGROUND CANVAS
     --------------------------------------------------------- */
  const bgCanvas = document.getElementById("bgCanvas");
  const ctx = bgCanvas && !reducedMotion ? bgCanvas.getContext("2d") : null;
  if (bgCanvas && ctx && !reducedMotion) {
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let chatBubbles = [];
    let petals = [];
    let animId = null;
    let resizeTimer = null;
    let lastDrawTime = 0;
    let cachedTheme = null;
    let cachedPetalSprites = [];

    const createScene = () => {
      const nodeCount = Math.min(34, Math.max(16, Math.floor((width * height) / 38000)));
      nodes = Array.from({ length: nodeCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.1 - Math.random() * 0.24,
        r: 1.4 + Math.random() * 2,
        alpha: 0.18 + Math.random() * 0.35,
        tone: i % 3
      }));

      const bubbleCount = Math.min(14, Math.max(7, Math.floor(width / 115)));
      const variants = ["typing", "lines", "voice"];
      chatBubbles = Array.from({ length: bubbleCount }, (_, i) => {
        const w = 44 + Math.random() * 44;
        const h = 24 + Math.random() * 14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          w,
          h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.18 - Math.random() * 0.26,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.008,
          tailRight: i % 2 === 1,
          variant: variants[i % variants.length],
          tone: i % 3,
          alpha: 0.16 + Math.random() * 0.16
        };
      });

      const petalCount = Math.min(30, Math.max(14, Math.floor(width / 52)));
      petals = Array.from({ length: petalCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 7.5 + Math.random() * 7.5,
        vy: 0.45 + Math.random() * 0.65,
        vx: (Math.random() - 0.35) * 0.35,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.022,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.014 + Math.random() * 0.012,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.025 + Math.random() * 0.02,
        tone: i % 4,
        alpha: 0.38 + Math.random() * 0.32
      }));
    };

    const resizeCanvas = (preserveScene = false) => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (!nextW || !nextH) return;
      const prevW = width;
      const prevH = height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextW;
      height = nextH;
      bgCanvas.width = Math.ceil(width * dpr);
      bgCanvas.height = Math.ceil(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (preserveScene && prevW > 0 && prevH > 0 && nodes.length) {
        const sx = width / prevW;
        const sy = height / prevH;
        nodes.forEach((p) => { p.x *= sx; p.y *= sy; });
        chatBubbles.forEach((b) => { b.x *= sx; b.y *= sy; });
        petals.forEach((pt) => { pt.x *= sx; pt.y *= sy; });
      } else {
        createScene();
      }
    };

    window.addEventListener("resize", () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => resizeCanvas(true), 120);
    }, { passive: true });
    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => {
      pointer.active = false;
    }, { passive: true });
    window.addEventListener("blur", () => {
      pointer.active = false;
    }, { passive: true });

    const lightPalette = {
      dots: ["18, 21, 28", "159, 120, 53", "45, 106, 98"],
      bubbleFill: ["255, 255, 255", "245, 243, 238", "239, 237, 232"],
      bubbleStroke: ["18, 21, 28", "159, 120, 53", "45, 106, 98"],
      petalColors: [
        ["244, 239, 229", "216, 198, 165"],
        ["236, 240, 239", "180, 204, 199"],
        ["255, 253, 249", "228, 222, 210"],
        ["232, 234, 239", "190, 196, 208"]
      ],
      petalVein: "130, 104, 58",
      line: "159, 120, 53",
      maxLineAlpha: 0.12
    };

    const darkPalette = {
      dots: ["212, 175, 106", "244, 241, 234", "94, 181, 166"],
      bubbleFill: ["21, 25, 34", "26, 31, 43", "17, 21, 29"],
      bubbleStroke: ["212, 175, 106", "148, 163, 184", "94, 181, 166"],
      petalColors: [
        ["240, 216, 164", "197, 155, 82"],
        ["228, 224, 214", "156, 150, 138"],
        ["184, 226, 218", "94, 181, 166"],
        ["203, 213, 225", "122, 134, 154"]
      ],
      petalVein: "244, 241, 234",
      line: "212, 175, 106",
      maxLineAlpha: 0.12
    };

    const buildPetalSprite = (cTop, cBot, veinRgb) => {
      const size = 40;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext?.("2d");
      if (!octx || !octx.createLinearGradient) return null;
      const r = 16;
      octx.translate(size / 2, size / 2);
      const g = octx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, `rgb(${cTop})`);
      g.addColorStop(1, `rgb(${cBot})`);

      octx.beginPath();
      octx.moveTo(0, -r);
      octx.bezierCurveTo(r * 0.92, -r * 0.55, r * 0.85, r * 0.65, 0, r);
      octx.bezierCurveTo(-r * 0.85, r * 0.65, -r * 0.92, -r * 0.55, 0, -r);
      octx.closePath();
      octx.fillStyle = g;
      octx.fill();

      octx.strokeStyle = `rgba(${veinRgb}, 0.35)`;
      octx.lineWidth = 1;
      octx.stroke();

      octx.beginPath();
      octx.moveTo(0, -r * 0.65);
      octx.quadraticCurveTo(r * 0.1, 0, 0, r * 0.72);
      octx.stroke();
      return off;
    };

    const getPalette = () => {
      const themeKey = html.getAttribute("data-theme") === "light" ? "light" : "dark";
      const palette = themeKey === "light" ? lightPalette : darkPalette;
      if (cachedTheme !== themeKey) {
        cachedTheme = themeKey;
        cachedPetalSprites = palette.petalColors.map(([cTop, cBot]) =>
          buildPetalSprite(cTop, cBot, palette.petalVein)
        );
      }
      return palette;
    };

    const drawPetal = (pt) => {
      const sprite = cachedPetalSprites[pt.tone];
      if (!sprite) return;
      const s = pt.size;
      const flutterScale = 0.42 + 0.58 * Math.abs(Math.cos(pt.flutterPhase));
      const drawW = (s * 2.5);
      const drawH = drawW * flutterScale;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.globalAlpha = pt.alpha;
      ctx.drawImage(sprite, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    };

    const drawRoundedBubble = (b, time, palette) => {
      const x = b.x;
      const y = b.y;
      const w = b.w;
      const h = b.h;
      const r = Math.min(11, h * 0.45);
      const fillRgb = palette.bubbleFill[b.tone];
      const strokeRgb = palette.bubbleStroke[b.tone];

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);

      if (b.tailRight) {
        ctx.lineTo(x + w - 8, y + h);
        ctx.lineTo(x + w - 3, y + h + 6);
        ctx.lineTo(x + w - 16, y + h);
        ctx.lineTo(x + r, y + h);
      } else {
        ctx.lineTo(x + 16, y + h);
        ctx.lineTo(x + 3, y + h + 6);
        ctx.lineTo(x + 8, y + h);
        ctx.lineTo(x + r, y + h);
      }

      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();

      ctx.fillStyle = `rgba(${fillRgb}, ${(b.alpha * 1.35).toFixed(3)})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${strokeRgb}, ${(b.alpha * 1.45).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Inner chat motif (typing dots, message lines, or voice bars)
      const cx = x + w / 2;
      const cy = y + h / 2;
      if (b.variant === "typing") {
        for (let k = -1; k <= 1; k++) {
          const bounce = Math.sin(time * 0.005 + k * 0.9 + b.swayPhase) * 2.2;
          ctx.beginPath();
          ctx.arc(cx + k * 8, cy + bounce, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${strokeRgb}, ${(b.alpha * 2.1).toFixed(3)})`;
          ctx.fill();
        }
      } else if (b.variant === "lines") {
        ctx.strokeStyle = `rgba(${strokeRgb}, ${(b.alpha * 1.75).toFixed(3)})`;
        ctx.lineCap = "round";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 11, cy - 3.5);
        ctx.lineTo(x + w - 11, cy - 3.5);
        ctx.moveTo(x + 11, cy + 3.5);
        ctx.lineTo(x + w * 0.62, cy + 3.5);
        ctx.stroke();
      } else {
        ctx.strokeStyle = `rgba(${strokeRgb}, ${(b.alpha * 1.85).toFixed(3)})`;
        ctx.lineCap = "round";
        ctx.lineWidth = 2;
        for (let k = -2; k <= 2; k++) {
          const barH = 3.5 + Math.abs(Math.sin(time * 0.006 + k * 0.8 + b.swayPhase)) * 6.5;
          ctx.beginPath();
          ctx.moveTo(cx + k * 5.5, cy - barH);
          ctx.lineTo(cx + k * 5.5, cy + barH);
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    const drawBg = (time = 0) => {
      if (document.hidden || !width || !height) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(drawBg);

      // Cap background canvas at ~55fps so 120Hz/144Hz monitors don't overdraw
      if (lastDrawTime && time - lastDrawTime < 18) return;
      const dt = lastDrawTime ? Math.min((time - lastDrawTime) / 16.667, 2.5) : 1;
      lastDrawTime = time;

      // Clear full physical backing buffer to prevent edge ghost trails on fractional DPI
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const palette = getPalette();
      const nodeLinkDistSq = 130 * 130;
      const nodePullDistSq = 140 * 140;
      const bubblePushDistSq = 160 * 160;
      const bubbleArcDistSq = 220 * 220;
      const petalBreezeDistSq = 130 * 130;

      // 1. Subtle connection nodes
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < nodePullDistSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const pull = (1 - dist / 140) * 0.012 * dt;
            p.x += dx * pull;
            p.y += dy * pull;
          }
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.dots[p.tone]}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < nodeLinkDistSq) {
            const lineAlpha = (1 - Math.sqrt(distSq) / 130) * palette.maxLineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${palette.line}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 2. Floating chat bubbles & curved reply arcs
      for (let i = 0; i < chatBubbles.length; i++) {
        const b = chatBubbles[i];
        b.swayPhase += b.swaySpeed * dt;
        b.x += (b.vx + Math.sin(b.swayPhase) * 0.16) * dt;
        b.y += b.vy * dt;

        if (pointer.active) {
          const bx = b.x + b.w / 2;
          const by = b.y + b.h / 2;
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < bubblePushDistSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 160) * 0.65 * dt;
            b.x += (dx / dist) * push;
            b.y += (dy / dist) * push;
          }
        }

        if (b.x < -b.w - 20) b.x = width + 20;
        if (b.x > width + 20) b.x = -b.w - 20;
        if (b.y < -b.h - 20) b.y = height + 20;
        if (b.y > height + 20) b.y = -b.h - 20;

        for (let j = i + 1; j < chatBubbles.length; j++) {
          const other = chatBubbles[j];
          const bCx = b.x + b.w / 2;
          const bCy = b.y + b.h / 2;
          const oCx = other.x + other.w / 2;
          const oCy = other.y + other.h / 2;
          const dx = bCx - oCx;
          const dy = bCy - oCy;
          const distSq = dx * dx + dy * dy;
          if (distSq < bubbleArcDistSq) {
            const arcAlpha = (1 - Math.sqrt(distSq) / 220) * (palette.maxLineAlpha * 1.15);
            ctx.save();
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(bCx, bCy);
            ctx.quadraticCurveTo((bCx + oCx) / 2, (bCy + oCy) / 2 - 22, oCx, oCy);
            ctx.strokeStyle = `rgba(${palette.line}, ${arcAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }

        drawRoundedBubble(b, time, palette);
      }

      // 3. Falling fluttering flower petals
      for (let i = 0; i < petals.length; i++) {
        const pt = petals[i];
        pt.swayPhase += pt.swaySpeed * dt;
        pt.flutterPhase += pt.flutterSpeed * dt;
        pt.rot += pt.rotSpeed * dt;
        pt.x += (pt.vx + Math.sin(pt.swayPhase) * 0.48) * dt;
        pt.y += pt.vy * dt;

        if (pointer.active) {
          const dx = pt.x - pointer.x;
          const dy = pt.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < petalBreezeDistSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const breeze = (1 - dist / 130) * 1.1 * dt;
            pt.x += (dx / dist) * breeze;
            pt.y += (dy / dist) * breeze * 0.35;
          }
        }

        if (pt.y > height + 24) {
          pt.y = -20;
          pt.x = Math.random() * width;
        }
        if (pt.x < -24) pt.x = width + 20;
        if (pt.x > width + 24) pt.x = -20;

        drawPetal(pt);
      }
    };

    resizeCanvas(false);
    if (!document.hidden) {
      animId = requestAnimationFrame(drawBg);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
        lastDrawTime = 0;
      } else if (!document.hidden && !animId) {
        lastDrawTime = 0;
        animId = requestAnimationFrame(drawBg);
      }
    });
  }

  /* ---------------------------------------------------------
     5. MOBILE MENU DRAWER
     --------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const closeDrawer = () => {
    menuToggle?.classList.remove("active");
    mobileDrawer?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    mobileDrawer?.setAttribute("aria-hidden", "true");
  };

  menuToggle?.addEventListener("click", () => {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  });

  document.querySelectorAll(".drawer-link, .drawer-cta").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("open")) {
      closeDrawer();
      menuToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1120 && mobileDrawer?.classList.contains("open")) {
      closeDrawer();
    }
  }, { passive: true });

  /* ---------------------------------------------------------
     6. SCROLL PROGRESS, PARALLAX ORBS, CHAPTER RAIL & REVEAL
     --------------------------------------------------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const chapterDots = document.querySelectorAll(".chapter-dot");
  const navHashLinks = Array.from(document.querySelectorAll(".nav-links a")).filter((link) => {
    const href = link.getAttribute("href") || "";
    return href.startsWith("#");
  });
  const trackedSections = ["top", "pillars", "experience-hub", "conversations", "initiatives", "journey", "immersion", "portal", "faq"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let cachedDocHeight = 0;
  let cachedWinHeight = window.innerHeight;
  let sectionOffsets = [];
  const refreshScrollMetrics = () => {
    cachedWinHeight = window.innerHeight;
    cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - cachedWinHeight);
    sectionOffsets = trackedSections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
  };
  refreshScrollMetrics();
  window.addEventListener("resize", refreshScrollMetrics, { passive: true });
  window.addEventListener("load", refreshScrollMetrics, { passive: true });

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  let pendingRevealCount = revealEls.length;
  let revealObserver = null;

  const revealVisibleInViewport = () => {
    if (!pendingRevealCount) return;
    const triggerBottom = window.innerHeight + 80;
    let remaining = 0;
    for (let i = 0; i < revealEls.length; i++) {
      const el = revealEls[i];
      if (el.classList.contains("is-visible")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add("is-visible");
        revealObserver?.unobserve(el);
      } else {
        remaining += 1;
      }
    }
    pendingRevealCount = remaining;
  };

  let scrollTicking = false;
  const updateOnScroll = () => {
    scrollTicking = false;
    const scrollTop = window.scrollY;
    if (!cachedDocHeight) {
      cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }
    const pct = cachedDocHeight > 0 ? Math.min(1, Math.max(0, scrollTop / cachedDocHeight)) : 0;

    if (scrollProgress) scrollProgress.style.transform = `scaleX(${pct.toFixed(4)})`;
    if (navbar) navbar.classList.toggle("is-scrolled", scrollTop > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", scrollTop > 520);

    let currentId = "top";
    const probe = scrollTop + cachedWinHeight * 0.36;
    for (let i = 0; i < sectionOffsets.length; i++) {
      if (sectionOffsets[i].top <= probe) currentId = sectionOffsets[i].id;
    }

    chapterDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.section === currentId);
    });
    navHashLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });

    revealVisibleInViewport();
  };

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  if ("IntersectionObserver" in window && !reducedMotion) {
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
    revealVisibleInViewport();
    window.addEventListener("hashchange", () => requestAnimationFrame(revealVisibleInViewport), { passive: true });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    pendingRevealCount = 0;
  }

  /* ---------------------------------------------------------
     7. SPOTLIGHT MOUSE-TRACKING GLOW & 3D TILT ON CARDS
     --------------------------------------------------------- */
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    let tiltRaf = null;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener("mousemove", (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(() => {
        tiltRaf = null;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = lastX - rect.left;
        const y = lastY - rect.top;
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);

        if (supportsHover && !reducedMotion && card.classList.contains("tilt-card")) {
          const px = (x / rect.width - 0.5) * 2;
          const py = (y / rect.height - 0.5) * 2;
          card.classList.add("is-tilting");
          card.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translateY(-4px)`;
        }
      });
    }, { passive: true });

    card.addEventListener("mouseleave", () => {
      if (tiltRaf) {
        cancelAnimationFrame(tiltRaf);
        tiltRaf = null;
      }
      if (card.classList.contains("tilt-card")) {
        card.classList.remove("is-tilting");
        card.style.transform = "";
      }
    }, { passive: true });
  });

  /* ---------------------------------------------------------
     7B. MAGNETIC CURSOR HOVER PHYSICS
     --------------------------------------------------------- */
  const magneticSelector = ".magnetic, .btn, .icon-btn, .filter-pill, .hub-tab, .nav-links a, .footer-links a, .back-to-top, .channel-btn, .journey-step, .quick-reply-chip";

  const bindMagneticElement = (el) => {
    if (!supportsHover || reducedMotion || el.dataset.magneticBound === "1") return;
    el.dataset.magneticBound = "1";

    const strength = Number(el.dataset.strength || (el.matches(".nav-links a, .footer-links a") ? 0.35 : 0.28));
    const maxShift = el.matches(".nav-links a, .footer-links a") ? 6 : 9;
    let magRaf = null;
    let lastX = 0;
    let lastY = 0;

    el.addEventListener("mousemove", (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (magRaf) return;
      magRaf = requestAnimationFrame(() => {
        magRaf = null;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const curX = parseFloat(el.style.getPropertyValue("--mag-x")) || 0;
        const curY = parseFloat(el.style.getPropertyValue("--mag-y")) || 0;
        const baseCenterX = rect.left - curX + rect.width / 2;
        const baseCenterY = rect.top - curY + rect.height / 2;
        const relX = lastX - baseCenterX;
        const relY = lastY - baseCenterY;
        const dx = Math.max(-maxShift, Math.min(maxShift, relX * strength));
        const dy = Math.max(-maxShift, Math.min(maxShift, relY * strength));

        el.classList.add("is-magnetized");
        el.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
      });
    }, { passive: true });

    el.addEventListener("mouseleave", () => {
      if (magRaf) {
        cancelAnimationFrame(magRaf);
        magRaf = null;
      }
      el.classList.remove("is-magnetized");
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    }, { passive: true });
  };

  if (supportsHover && !reducedMotion) {
    document.querySelectorAll(magneticSelector).forEach(bindMagneticElement);
    const magObserver = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches?.(magneticSelector)) bindMagneticElement(node);
          node.querySelectorAll?.(magneticSelector).forEach(bindMagneticElement);
        });
      });
    });
    magObserver.observe(body, { childList: true, subtree: true });
  }

  /* ---------------------------------------------------------
     7C. PROXIMITY MAGNETIC CARDS (PULLS TOWARD NEARBY ARROW)
     --------------------------------------------------------- */
  const magneticCardSelector =
    ".pillar-card, .init-card, .portal-card, .benefit-card, .voice-card, .imm-chip, .immersion-calc, .deck-card";

  if (supportsHover && !reducedMotion) {
    const cardStates = new Map();
    const pointerPos = { x: -9999, y: -9999, active: false };
    const PROXIMITY_RADIUS = 110;
    let cardRafId = null;

    const registerCards = () => {
      document.querySelectorAll(magneticCardSelector).forEach((card) => {
        if (!cardStates.has(card)) {
          cardStates.set(card, { x: 0, y: 0, near: false });
        }
      });
    };
    registerCards();

    const stepMagneticCards = () => {
      cardRafId = null;
      if (document.hidden) return;

      let anyMoving = false;
      const vh = window.innerHeight;
      const batch = [];

      // Phase 1: Batch all layout reads before any DOM writes
      cardStates.forEach((state, card) => {
        if (card.classList.contains("is-hidden")) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        batch.push({ state, card, rect });
      });

      // Phase 2: Compute targets and apply minimal DOM writes
      for (let i = 0; i < batch.length; i++) {
        const { state, card, rect } = batch[i];
        const baseLeft = rect.left - state.x;
        const baseTop = rect.top - state.y;
        const baseRight = baseLeft + rect.width;
        const baseBottom = baseTop + rect.height;

        if (baseBottom < -PROXIMITY_RADIUS || baseTop > vh + PROXIMITY_RADIUS) {
          if (state.near) {
            state.near = false;
            card.classList.remove("is-near-pointer");
          }
          if (Math.abs(state.x) > 0.05 || Math.abs(state.y) > 0.05) {
            state.x *= 0.8;
            state.y *= 0.8;
            card.style.setProperty("--card-mag-x", `${state.x.toFixed(2)}px`);
            card.style.setProperty("--card-mag-y", `${state.y.toFixed(2)}px`);
            anyMoving = true;
          } else if (state.x !== 0 || state.y !== 0) {
            state.x = 0;
            state.y = 0;
            card.style.setProperty("--card-mag-x", "0px");
            card.style.setProperty("--card-mag-y", "0px");
          }
          continue;
        }

        let targetX = 0;
        let targetY = 0;
        let near = false;

        if (pointerPos.active) {
          const dxEdge = Math.max(baseLeft - pointerPos.x, 0, pointerPos.x - baseRight);
          const dyEdge = Math.max(baseTop - pointerPos.y, 0, pointerPos.y - baseBottom);
          const edgeDist = Math.hypot(dxEdge, dyEdge);

          if (edgeDist < PROXIMITY_RADIUS) {
            near = true;
            const influence = Math.pow(1 - edgeDist / PROXIMITY_RADIUS, 1.25);
            const cx = baseLeft + rect.width / 2;
            const cy = baseTop + rect.height / 2;
            const rawX = ((pointerPos.x - cx) / Math.max(rect.width / 2, 1)) * 8 * influence;
            const rawY = ((pointerPos.y - cy) / Math.max(rect.height / 2, 1)) * 7 * influence;
            targetX = Math.max(-9, Math.min(9, rawX));
            targetY = Math.max(-8, Math.min(8, rawY));
          }
        }

        if (state.near !== near) {
          state.near = near;
          card.classList.toggle("is-near-pointer", near);
        }

        const prevX = state.x;
        const prevY = state.y;
        state.x += (targetX - state.x) * 0.14;
        state.y += (targetY - state.y) * 0.14;

        const settled =
          Math.abs(state.x - targetX) < 0.04 &&
          Math.abs(state.y - targetY) < 0.04 &&
          Math.abs(targetX) < 0.04 &&
          Math.abs(targetY) < 0.04;

        if (settled) {
          if (prevX !== 0 || prevY !== 0) {
            state.x = 0;
            state.y = 0;
            card.style.setProperty("--card-mag-x", "0px");
            card.style.setProperty("--card-mag-y", "0px");
          }
        } else {
          const moved = Math.abs(state.x - prevX) > 0.01 || Math.abs(state.y - prevY) > 0.01;
          if (moved) {
            card.style.setProperty("--card-mag-x", `${state.x.toFixed(2)}px`);
            card.style.setProperty("--card-mag-y", `${state.y.toFixed(2)}px`);
          }
          if (Math.abs(state.x - targetX) >= 0.04 || Math.abs(state.y - targetY) >= 0.04) {
            anyMoving = true;
          }
        }
      }

      if (anyMoving) {
        cardRafId = requestAnimationFrame(stepMagneticCards);
      }
    };

    const wakeMagneticCards = () => {
      if (!cardRafId && !document.hidden) {
        cardRafId = requestAnimationFrame(stepMagneticCards);
      }
    };

    window.addEventListener("mousemove", (e) => {
      pointerPos.x = e.clientX;
      pointerPos.y = e.clientY;
      pointerPos.active = true;
      wakeMagneticCards();
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (pointerPos.active) wakeMagneticCards();
    }, { passive: true });

    const clearPointer = () => {
      if (!pointerPos.active) return;
      pointerPos.active = false;
      wakeMagneticCards();
    };
    document.documentElement.addEventListener("mouseleave", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearPointer();
    });
  }

  /* Run counters on pages without the entrance overlay */
  if (!document.getElementById("entranceOverlay")) {
    body.classList.add("is-entered");
    document.querySelectorAll(".count-up").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      const duration = reducedMotion ? 10 : 1100;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(target * eased).toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------------------------------------------------------
     9. ALWAYS-VISIBLE RIGHT-BOTTOM AI CHAT BOARD
     --------------------------------------------------------- */
  const inPagesDir = /\/pages\/[^/]+$/i.test(window.location.pathname);
  const pagePrefix = inPagesDir ? "" : "pages/";
  const homePrefix = inPagesDir ? "../" : "";

  if (!document.getElementById("aiChatDock")) {
    const dock = document.createElement("div");
    dock.className = "ai-chat-dock";
    dock.id = "aiChatDock";
    dock.innerHTML = `
      <section class="ai-chat-board" id="aiChatBoard" role="dialog" aria-label="AI Study and Chat Board" hidden>
        <div class="ai-board-head">
          <div class="ai-board-title">
            <span class="ai-board-badge" aria-hidden="true">🤖</span>
            <div>
              <strong>AI Chat Board</strong>
              <small>Study Buddy &amp; Circle Guide • Online</small>
            </div>
          </div>
          <button type="button" class="ai-board-close" id="aiBoardClose" aria-label="Close AI Chat Board">✕</button>
        </div>

        <div class="ai-board-messages" id="aiBoardMessages" aria-live="polite"></div>

        <div class="ai-board-prompts" id="aiBoardPrompts">
          <button type="button" class="ai-prompt-chip" data-prompt="Give me a 30s speaking prompt">30s Speaking Prompt</button>
          <button type="button" class="ai-prompt-chip" data-prompt="Build a 25m study sprint">25m Study Sprint</button>
          <button type="button" class="ai-prompt-chip" data-prompt="How to beat stage fear?">Beat Stage Fear</button>
          <button type="button" class="ai-prompt-chip" data-prompt="Which circle fits me?">Find My Circle</button>
        </div>

        <form class="ai-board-form" id="aiBoardForm">
          <input type="text" id="aiBoardInput" placeholder="Ask about study sprints, prompts, or circles..." maxlength="180" autocomplete="off" />
          <button type="submit" class="btn btn-primary btn-sm">Send</button>
        </form>
      </section>

      <button type="button" class="ai-chat-fab" id="aiChatFab" aria-expanded="false" aria-controls="aiChatBoard" title="Open AI Chat Board">
        <span class="ai-chat-fab-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 9h8M8 13h5" />
          </svg>
        </span>
        <span>AI Chat Board</span>
        <span class="ai-chat-fab-dot" aria-hidden="true"></span>
      </button>
    `;
    body.appendChild(dock);
  }

  const aiChatFab = document.getElementById("aiChatFab");
  const aiChatBoard = document.getElementById("aiChatBoard");
  const aiBoardClose = document.getElementById("aiBoardClose");
  const aiBoardMessages = document.getElementById("aiBoardMessages");
  const aiBoardForm = document.getElementById("aiBoardForm");
  const aiBoardInput = document.getElementById("aiBoardInput");
  const aiPromptChips = document.querySelectorAll(".ai-prompt-chip");

  const studyPrompts = [
    "Why is peer accountability often stronger than studying alone for 5 hours?",
    "Explain one concept you learned this week in 3 crisp sentences.",
    "Should universities grade communication and teamwork as heavily as exams?",
    "Pitch a campus problem you would solve in 48 hours with 3 teammates."
  ];
  let promptCursor = 0;

  const appendAiMessage = (text, sender = "bot", links = []) => {
    if (!aiBoardMessages) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${sender === "user" ? "is-user" : "is-bot"}`;
    const p = document.createElement("span");
    p.textContent = text;
    msg.appendChild(p);

    if (links.length) {
      const linkRow = document.createElement("div");
      linkRow.className = "ai-msg-links";
      links.forEach((item) => {
        const a = document.createElement("a");
        a.className = "ai-msg-link";
        a.href = item.href;
        if (item.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = item.label;
        linkRow.appendChild(a);
      });
      msg.appendChild(linkRow);
    }

    aiBoardMessages.appendChild(msg);
    aiBoardMessages.scrollTop = aiBoardMessages.scrollHeight;
  };

  const getAiReply = (rawQuery) => {
    const q = rawQuery.toLowerCase();
    if (q.includes("prompt") || q.includes("topic") || q.includes("30s")) {
      const topic = studyPrompts[promptCursor % studyPrompts.length];
      promptCursor += 1;
      return {
        text: `Here is your 30s Study & Speaking Prompt: "${topic}" Try structuring your answer as Hook → Example → Takeaway.`,
        links: [{ label: "Try 30s Booth →", href: `${homePrefix}index.html#experience-hub` }]
      };
    }
    if (q.includes("study") || q.includes("sprint") || q.includes("focus") || q.includes("pomodoro") || q.includes("plan")) {
      return {
        text: "Try a 25-5 Study Sprint: 25 mins active recall (no phone), 5 mins summarizing out loud. Open our interactive Study Planner to run the live Pomodoro timer and organize your daily subjects!",
        links: [
          { label: "Open Study Planner →", href: `${pagePrefix}study-planner.html` },
          { label: "Explore Initiatives →", href: `${pagePrefix}initiatives.html` }
        ]
      };
    }
    if (q.includes("fear") || q.includes("fluency") || q.includes("speak") || q.includes("shweta")) {
      return {
        text: "Start in Mrs. Shweta Shukla's 100% free 4-person Certified Fluency Coaching batch—small rooms mean zero crowd anxiety and personalized pacing feedback.",
        links: [
          { label: "Apply for Coaching ↗", href: "https://forms.gle/SZy3e6jAoV2F4b1NA", external: true },
          { label: "30s Booth →", href: `${homePrefix}index.html#experience-hub` }
        ]
      };
    }
    if (q.includes("circle") || q.includes("wellness") || q.includes("fit") || q.includes("join")) {
      return {
        text: "Looking for your ideal space? Connect Circle (10–12 peers) is great for safe conversation & friendships, while Blueprint Syndicate & Mind Nutrients fit builders and skill learners.",
        links: [
          { label: "Circle Matchmaker →", href: `${homePrefix}index.html#experience-hub` },
          { label: "Application Portal →", href: `${pagePrefix}contact.html` }
        ]
      };
    }
    if (q.includes("immersion") || q.includes("delhi") || q.includes("college") || q.includes("budget")) {
      return {
        text: "Our New Delhi University Immersion runs 2–7 days for 20+ students (₹3,000/student/day) with live market sprints and leadership debriefs.",
        links: [{ label: "Open Budget Estimator →", href: `${pagePrefix}immersion.html` }]
      };
    }
    return {
      text: "I can help you generate a 30s speaking prompt, plan a 25-minute study sprint in the Study Planner, or match you to a free InteractUp peer circle.",
      links: [
        { label: "Study Planner →", href: `${pagePrefix}study-planner.html` },
        { label: "All Initiatives →", href: `${pagePrefix}initiatives.html` }
      ]
    };
  };

  const setAiBoardOpen = (open) => {
    if (!aiChatBoard || !aiChatFab) return;
    aiChatBoard.hidden = !open;
    aiChatFab.setAttribute("aria-expanded", String(open));
    if (open) {
      aiBoardInput?.focus();
    }
  };

  if (aiBoardMessages && !aiBoardMessages.children.length) {
    appendAiMessage(
      "Hi! Welcome to the InteractUp AI Chat Board. Need a study sprint plan, an impromptu speaking prompt, or help picking a circle?"
    );
  }

  aiChatFab?.addEventListener("click", () => {
    if (!aiChatBoard) return;
    setAiBoardOpen(aiChatBoard.hidden);
  });

  aiBoardClose?.addEventListener("click", () => {
    setAiBoardOpen(false);
    aiChatFab?.focus();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aiChatBoard && !aiChatBoard.hidden) {
      setAiBoardOpen(false);
      aiChatFab?.focus();
    }
  });

  const handleAiUserQuery = (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    appendAiMessage(text, "user");
    if (aiBoardInput) aiBoardInput.value = "";
    const reply = getAiReply(text);
    window.setTimeout(() => appendAiMessage(reply.text, "bot", reply.links), 240);
  };

  aiBoardForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAiUserQuery(aiBoardInput?.value || "");
  });

  aiPromptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleAiUserQuery(chip.dataset.prompt || chip.textContent || "");
    });
  });
});
