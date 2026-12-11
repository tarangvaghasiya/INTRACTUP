document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     MEMBER PROFILE PAGE (EDIT, TABS, GOALS & COPY CERT ID)
     --------------------------------------------------------- */
  const editProfileBtn = document.getElementById("editProfileBtn");
  const cancelEditProfileBtn = document.getElementById("cancelEditProfileBtn");
  const resetProfileBtn = document.getElementById("resetProfileBtn");
  const editProfilePanel = document.getElementById("editProfilePanel");
  const editProfileForm = document.getElementById("editProfileForm");
  const shareProfileBtn = document.getElementById("shareProfileBtn");
  const profileToast = document.getElementById("profileToast");

  const profName = document.getElementById("profName");
  const profAvatar = document.getElementById("profAvatar");
  const profHeadline = document.getElementById("profHeadline");
  const profLocation = document.getElementById("profLocation");
  const profBio = document.getElementById("profBio");
  const profLinkedInLink = document.getElementById("profLinkedInLink");

  const defaultProfile = {
    name: "Ananya Verma",
    headline: "B.Com (Hons) • Impromptu Speaker & Connect Circle Host",
    college: "Delhi University • Delhi NCR Chapter • Member since 2025",
    bio: "Started at InteractUp to overcome microphone hesitation in Mrs. Shweta Shukla’s 4-person fluency batch. Now mentoring newcomers in Connect Circle mixers, competing in weekend Mock Press arenas, and co-building student initiatives.",
    linkedin: "https://lnkd.in/dD9iUi76"
  };

  let toastTimer = null;
  const showToast = (msg) => {
    if (!profileToast) return;
    if (toastTimer) clearTimeout(toastTimer);
    profileToast.textContent = msg;
    profileToast.hidden = false;
    toastTimer = window.setTimeout(() => {
      profileToast.hidden = true;
      toastTimer = null;
    }, 2400);
  };

  const copyToClipboard = async (text) => {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(ta);
      return copied;
    } catch (e) {
      return false;
    }
  };

  const sanitizeExternalUrl = (raw, fallback) => {
    const val = (raw || "").trim();
    if (!val) return fallback;
    const withProto = /^https?:\/\//i.test(val) ? val : /^[a-z0-9.-]+\.[a-z]{2,}/i.test(val) ? `https://${val}` : "";
    if (!withProto) return fallback;
    try {
      const parsed = new URL(withProto);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const getInitials = (name) =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("") || "IU";

  const applyProfileData = (data) => {
    if (!data) return;
    if (profName && data.name) profName.textContent = data.name;
    const avatarImg = profAvatar?.querySelector("img");
    if (avatarImg && data.name) {
      avatarImg.alt = data.name;
    } else if (profAvatar && data.name && !avatarImg) {
      profAvatar.textContent = getInitials(data.name);
    }
    if (profHeadline && data.headline) profHeadline.textContent = data.headline;
    if (profLocation && data.college) profLocation.textContent = data.college;
    if (profBio && data.bio) profBio.textContent = data.bio;
    if (profLinkedInLink && data.linkedin) {
      profLinkedInLink.href = sanitizeExternalUrl(data.linkedin, defaultProfile.linkedin);
    }
  };

  if (profName) {
    try {
      const savedProfile = JSON.parse(localStorage.getItem("interactup_profile_v1") || "null");
      applyProfileData(savedProfile);
    } catch (e) {}

    editProfileBtn?.addEventListener("click", () => {
      if (!editProfilePanel) return;
      const isHidden = editProfilePanel.hidden;
      editProfilePanel.hidden = !isHidden;
      if (isHidden) {
        document.getElementById("editName").value = profName?.textContent.trim() || "";
        document.getElementById("editHeadline").value = profHeadline?.textContent.trim() || "";
        document.getElementById("editCollege").value = profLocation?.textContent.trim() || "";
        document.getElementById("editBio").value = profBio?.textContent.trim() || "";
        document.getElementById("editLinkedIn").value = profLinkedInLink?.href || "";
        editProfilePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    cancelEditProfileBtn?.addEventListener("click", () => {
      if (editProfilePanel) editProfilePanel.hidden = true;
    });

    resetProfileBtn?.addEventListener("click", () => {
      applyProfileData(defaultProfile);
      try {
        localStorage.removeItem("interactup_profile_v1");
      } catch (e) {}
      if (editProfilePanel) editProfilePanel.hidden = true;
      showToast("Profile restored to default ✓");
    });

    editProfileForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nextData = {
        name: document.getElementById("editName")?.value.trim() || defaultProfile.name,
        headline: document.getElementById("editHeadline")?.value.trim() || defaultProfile.headline,
        college: document.getElementById("editCollege")?.value.trim() || defaultProfile.college,
        bio: document.getElementById("editBio")?.value.trim() || defaultProfile.bio,
        linkedin: sanitizeExternalUrl(document.getElementById("editLinkedIn")?.value, defaultProfile.linkedin)
      };
      applyProfileData(nextData);
      try {
        localStorage.setItem("interactup_profile_v1", JSON.stringify(nextData));
      } catch (err) {}
      if (editProfilePanel) editProfilePanel.hidden = true;
      showToast("Profile updated ✓");
    });
  }

  shareProfileBtn?.addEventListener("click", async () => {
    const ok = await copyToClipboard(window.location.href);
    showToast(ok ? "Profile link copied to clipboard ✓" : "Copy unavailable in this browser");
  });

  /* Dashboard Tabs */
  const profileTabs = document.querySelectorAll(".profile-tab");
  const profilePanels = document.querySelectorAll(".profile-panel");
  profileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.profileTab;
      profileTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      profilePanels.forEach((p) => {
        p.classList.toggle("active", p.id === `panel-${target}`);
      });
    });
  });

  /* Copy Certificate IDs */
  document.querySelectorAll(".copy-cert-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const certId = btn.dataset.cert || "";
      if (!certId) return;
      const ok = await copyToClipboard(certId);
      const prev = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = prev;
      btn.textContent = ok ? "Copied ✓" : "Copy failed";
      window.setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    });
  });

  /* Weekly Goals Persistence */
  const goalCheckboxes = document.querySelectorAll('#profileGoalList input[type="checkbox"]');
  try {
    const savedGoals = JSON.parse(localStorage.getItem("interactup_goals_v1") || "null");
    if (savedGoals) {
      goalCheckboxes.forEach((cb) => {
        const key = cb.dataset.goal;
        if (key && key in savedGoals) cb.checked = Boolean(savedGoals[key]);
      });
    }
  } catch (e) {}

  const syncGoalClasses = () => {
    const state = {};
    goalCheckboxes.forEach((cb) => {
      cb.closest(".goal-item")?.classList.toggle("is-done", cb.checked);
      if (cb.dataset.goal) state[cb.dataset.goal] = cb.checked;
    });
    try {
      localStorage.setItem("interactup_goals_v1", JSON.stringify(state));
    } catch (e) {}
  };

  goalCheckboxes.forEach((cb) => cb.addEventListener("change", syncGoalClasses));
  syncGoalClasses();
});
