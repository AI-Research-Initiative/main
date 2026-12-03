/**
 * AISRI — Reusable Components & Interactive Behavior
 * Hydrates shared header, footer, cards, sub-project pages, consent modal,
 * FAQ accordions, publication filters, and contact inquiry builder.
 */
(function () {
  const DATA = window.AISRI_DATA;
  const CONFIG = window.AISRI_SURVEY_CONFIG;

  function getRootPrefix() {
    const bodyRoot = document.body.getAttribute("data-root");
    return bodyRoot ? bodyRoot.replace(/\/+$/, "") : ".";
  }

  function resolvePath(relPath) {
    const root = getRootPrefix();
    return root === "." ? relPath : `${root}/${relPath}`;
  }

  function getActivePage() {
    return document.body.getAttribute("data-page") || "";
  }

  /* -----------------------------------------------------------------------
     Shared Header & Navigation
     ----------------------------------------------------------------------- */
  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const active = getActivePage();
    const isSubproject = active.startsWith("subproject:");

    const phases = Array.isArray(DATA.phases) ? DATA.phases : [];
    const dropdownItems = phases.length
      ? phases
          .map((phase) => {
            const items = DATA.subprojects
              .filter((sp) => sp.phaseId === phase.id)
              .map(
                (sp) => `
                <a class="nav-dropdown-item" href="${resolvePath(sp.slug)}" ${
                  active === "subproject:" + sp.id ? 'aria-current="page"' : ""
                }>
                  <span class="dot" aria-hidden="true"></span>
                  <span>${sp.title}</span>
                </a>`
              )
              .join("");
            return `<div class="nav-dropdown-group">${phase.label}: ${phase.title}</div>${items}`;
          })
          .join("")
      : DATA.subprojects
          .map(
            (sp) => `
            <a class="nav-dropdown-item" href="${resolvePath(sp.slug)}" ${
              active === "subproject:" + sp.id ? 'aria-current="page"' : ""
            }>
              <span class="dot" aria-hidden="true"></span>
              <span>${sp.title}</span>
            </a>`
          )
          .join("");

    mount.innerHTML = `
      <div class="container nav-bar">
        <a class="brand" href="${resolvePath("index.html")}">
          <span class="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
            </svg>
          </span>
          <span class="brand-text">
            <span class="brand-name">${DATA.initiative.shortName}</span>
            <span class="brand-tag">${DATA.initiative.fullName}</span>
          </span>
        </a>

        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" id="nav-toggle-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          Menu
        </button>

        <nav aria-label="Primary Navigation">
          <ul class="nav-links" id="primary-nav">
            <li><a class="nav-link" href="${resolvePath("index.html")}" ${active === "home" ? 'aria-current="page"' : ""}>Home</a></li>
            <li class="nav-dropdown" id="subprojects-dropdown">
              <button class="nav-link nav-dropdown-btn" type="button" aria-expanded="false" aria-haspopup="true" ${
                isSubproject ? 'aria-current="page"' : ""
              }>
                Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              <div class="nav-dropdown-menu" role="menu">
                ${dropdownItems}
              </div>
            </li>
            <li><a class="nav-link" href="${resolvePath("about.html")}" ${active === "about" ? 'aria-current="page"' : ""}>About</a></li>
            <li><a class="nav-link" href="${resolvePath("methodology.html")}" ${active === "methodology" ? 'aria-current="page"' : ""}>Methodology</a></li>
            <li><a class="nav-link" href="${resolvePath("team.html")}" ${active === "team" ? 'aria-current="page"' : ""}>Team</a></li>
            <li><a class="nav-link" href="${resolvePath("publications.html")}" ${active === "publications" ? 'aria-current="page"' : ""}>Publications</a></li>
            <li><a class="nav-link" href="${resolvePath("contact.html")}" ${active === "contact" ? 'aria-current="page"' : ""}>Contact</a></li>
          </ul>
        </nav>
      </div>
    `;

    const toggleBtn = document.getElementById("nav-toggle-btn");
    const navList = document.getElementById("primary-nav");
    const dropdown = document.getElementById("subprojects-dropdown");
    const dropdownBtn = dropdown ? dropdown.querySelector(".nav-dropdown-btn") : null;

    if (toggleBtn && navList) {
      toggleBtn.addEventListener("click", () => {
        const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!expanded));
        navList.classList.toggle("open", !expanded);
      });
    }

    if (dropdown && dropdownBtn) {
      dropdownBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const expanded = dropdownBtn.getAttribute("aria-expanded") === "true";
        dropdownBtn.setAttribute("aria-expanded", String(!expanded));
        dropdown.classList.toggle("open", !expanded);
      });

      document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* -----------------------------------------------------------------------
     Shared Footer
     ----------------------------------------------------------------------- */
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    const spLinks = DATA.subprojects
      .map((sp) => `<li><a href="${resolvePath(sp.slug)}">${sp.title}</a></li>`)
      .join("");

    mount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-name" style="margin-bottom:8px;">${DATA.initiative.shortName} — ${DATA.initiative.fullName}</div>
            <p style="font-size:0.88rem; max-width:340px;">
              Faculty-led empirical research at IIM Jammu exploring how AI is reshaping learning, work, leadership, and policy.
            </p>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0;">
              3 phases &bull; 9 projects &bull; 4–5 min anonymous surveys
            </p>
          </div>
          <div>
            <div class="footer-heading">Projects</div>
            <ul class="footer-links">
              ${spLinks}
            </ul>
          </div>
          <div>
            <div class="footer-heading">Initiative</div>
            <ul class="footer-links">
              <li><a href="${resolvePath("about.html")}">About the Research</a></li>
              <li><a href="${resolvePath("methodology.html")}">Research Methodology</a></li>
              <li><a href="${resolvePath("team.html")}">Research Team</a></li>
              <li><a href="${resolvePath("publications.html")}">Publications &amp; Findings</a></li>
              <li><a href="${resolvePath("contact.html")}">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-heading">Contact</div>
            <ul class="footer-links">
              <li><a href="mailto:${DATA.initiative.contactEmail}">${DATA.initiative.contactEmail}</a></li>
              <li style="color:var(--text-secondary);">IIM Jammu</li>
              <li><a href="${resolvePath("contact.html")}">Send an Inquiry</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2026 ${DATA.initiative.fullName} (${DATA.initiative.shortName}). Academic Research Platform.</span>
          <span>Economics &bull; Education &bull; Technology &bull; Future of Work</span>
        </div>
      </div>
    `;
  }

  /* -----------------------------------------------------------------------
     Homepage: Six Sub-Project Cards
     ----------------------------------------------------------------------- */
  function renderProjectCard(sp) {
    const cfg = CONFIG[sp.id] || { isActive: false, estimatedTime: "4–5 minutes", statusLabel: "Survey Coming Soon" };
    const statusClass = cfg.isActive ? "status-pill--active" : "status-pill--pending";
    const statusText = cfg.statusLabel || (cfg.isActive ? "Survey Open" : "Survey Coming Soon");

    return `
      <article class="card card--interactive subproject-card">
        <div class="subproject-card-body">
          <div class="subproject-card-top">
            <div class="icon-badge">
              ${sp.icon}
            </div>
            <span class="status-pill ${statusClass}">
              ${statusText}
            </span>
          </div>
          <div class="project-kicker">
            ${sp.number}
          </div>
          <h3>${sp.title}</h3>
          <div class="subproject-card-target">${sp.targetSummary}</div>
          <p style="font-size:0.96rem; margin-bottom:0;">${sp.introduction}</p>
        </div>
        <div class="subproject-card-footer">
          <span class="time-note">Est. ${cfg.estimatedTime}</span>
          <a class="btn btn-secondary btn-sm" href="${resolvePath(sp.slug)}">Explore Project &rarr;</a>
        </div>
      </article>
    `;
  }

  function renderSubprojectGrid() {
    const grid = document.getElementById("subprojects-grid");
    if (!grid) return;

    const phases = Array.isArray(DATA.phases) ? DATA.phases : [];
    if (!phases.length) {
      grid.innerHTML = `<div class="grid-2">${DATA.subprojects.map(renderProjectCard).join("")}</div>`;
      return;
    }

    grid.innerHTML = phases
      .map((phase) => {
        const phaseItems = DATA.subprojects.filter((sp) => sp.phaseId === phase.id);
        const gridClass = phaseItems.length === 3 ? "grid-3" : "grid-2";
        const cards = phaseItems.map(renderProjectCard).join("");
        return `
          <div class="phase-group" id="${phase.id}">
            <div class="phase-header">
              <h3 class="phase-title"><span class="phase-label">${phase.label}:</span>${phase.title}</h3>
              <p class="phase-subtitle">${phase.subtitle}</p>
            </div>
            <div class="${gridClass}">
              ${cards}
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* -----------------------------------------------------------------------
     Sub-Project Dedicated Page Renderer
     ----------------------------------------------------------------------- */
  function renderSubprojectPage() {
    const container = document.getElementById("subproject-detail-root");
    if (!container) return;

    const id = container.getAttribute("data-subproject-id");
    const sp = DATA.subprojects.find((item) => item.id === id);
    if (!sp) return;

    const cfg = CONFIG[sp.id] || { isActive: false, googleFormUrl: "", estimatedTime: "4–5 minutes", statusLabel: "Survey Coming Soon" };
    const statusText = cfg.statusLabel || (cfg.isActive ? "Survey Open" : "Survey Coming Soon");

    let surveyCtaHtml = "";
    if (cfg.isActive && Array.isArray(cfg.surveys) && cfg.surveys.length) {
      const btns = cfg.surveys
        .map((s) =>
          s.url
            ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; margin-bottom:10px;">
                 ${s.label} &nearr;
               </a>`
            : `<span class="btn btn-secondary" style="width:100%; margin-bottom:10px; cursor:default;" aria-disabled="true">
                 ${s.label} &mdash; Coming Soon
               </span>`
        )
        .join("");
      surveyCtaHtml = `
        ${btns}
        <p style="font-size:0.78rem; color:var(--text-muted); margin:4px 0 0; text-align:center;">
          No sign-in required &mdash; opens in Google Forms.
        </p>`;
    } else if (cfg.isActive && cfg.googleFormUrl) {
      surveyCtaHtml = `
        <a href="${cfg.googleFormUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">
          Start Survey &nearr;
        </a>
        <p style="font-size:0.78rem; color:var(--text-muted); margin:10px 0 0; text-align:center;">
          No sign-in required &mdash; opens in Google Forms.
        </p>`;
    } else {
      surveyCtaHtml = `
        <span class="btn btn-secondary" style="width:100%; cursor:default;" aria-disabled="true">
          Survey Coming Soon
        </span>
        <p style="font-size:0.78rem; color:var(--text-muted); margin:10px 0 0; text-align:center;">
          This questionnaire is being finalized for Wave 1 launch.
        </p>`;
    }

    const themesHtml = sp.themes.map((t) => `<span class="chip">${t}</span>`).join("");
    const objectivesHtml = sp.objectives.map((o) => `<li>${o}</li>`).join("");
    const eligibilityHtml = sp.eligibility.map((e) => `<li>${e}</li>`).join("");
    const rqHtml = sp.researchQuestions.map((q) => `<li>${q}</li>`).join("");
    const faqsHtml = sp.faqs
      .map(
        (f, idx) => `
        <div class="faq-item">
          <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="faq-panel-${idx}">
            <span>${f.q}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel" id="faq-panel-${idx}">
            <p style="margin:0;">${f.a}</p>
          </div>
        </div>`
      )
      .join("");

    const otherStudies = DATA.subprojects
      .filter((other) => other.id !== sp.id)
      .map(
        (other) => `
        <a class="nav-dropdown-item" href="${resolvePath(other.slug)}" style="border:1px solid var(--border-light); margin-bottom:6px;">
          <span class="dot" aria-hidden="true"></span>
          <span>${other.title}</span>
        </a>`
      )
      .join("");

    container.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="${resolvePath("index.html")}">Home</a>
            <span aria-hidden="true">/</span>
            <a href="${resolvePath("index.html")}#projects">Projects</a>
            <span aria-hidden="true">/</span>
            <span>${sp.title}</span>
          </nav>
          <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:12px;">
            <span class="eyebrow" style="margin-bottom:0;">${sp.phaseLabel ? `${sp.phaseLabel} &bull; ` : ""}${sp.number}</span>
            <span class="status-pill ${cfg.isActive ? "status-pill--active" : "status-pill--pending"}">
              ${statusText}
            </span>
          </div>
          <h1 class="page-title">${sp.title}</h1>
          <p class="page-lead">${sp.introduction}</p>
        </div>
      </section>

      <section class="section">
        <div class="container two-col-layout">
          <div>
            <h2>Research Objectives</h2>
            <ul class="check-list" style="margin-bottom:32px;">
              ${objectivesHtml}
            </ul>

            <h2>Who Can Participate?</h2>
            <ul class="check-list" style="margin-bottom:24px;">
              ${eligibilityHtml}
            </ul>

            <h2 style="margin-top:32px;">Core Research Themes</h2>
            <div class="theme-chips" style="margin-bottom:32px;">
              ${themesHtml}
            </div>

            <h2>Key Research Questions</h2>
            <ul class="check-list" style="margin-bottom:36px;">
              ${rqHtml}
            </ul>

            <h2>Frequently Asked Questions</h2>
            <div class="faq-list" style="margin-bottom:36px;">
              ${faqsHtml}
            </div>

            <div class="callout callout--info">
              <h4>Anonymous &amp; Voluntary Participation</h4>
              <p style="font-size:0.93rem;">${sp.privacyStatement}</p>
            </div>
          </div>

          <aside class="sticky-sidebar" aria-label="Survey Participation Sidebar">
            <div class="survey-box">
              <h3>Take the Survey</h3>
              <p style="font-size:0.92rem;">
                Quick, anonymous survey conducted by the ${DATA.initiative.fullName} (${DATA.initiative.shortName}) at IIM Jammu.
              </p>
              <ul class="meta-list">
                ${sp.phaseLabel ? `<li><span>Phase</span><span>${sp.phaseLabel}</span></li>` : ""}
                <li><span>Participants</span><span>${sp.targetSummary}</span></li>
                <li><span>Estimated Time</span><span>${cfg.estimatedTime}</span></li>
                <li><span>Format</span><span>Google Forms (Anonymous)</span></li>
                <li><span>Status</span><span>${cfg.isActive ? "Open Now" : "Coming Soon"}</span></li>
              </ul>

              ${surveyCtaHtml}
            </div>

            <div class="card" style="padding:20px;">
              <h4 style="font-size:0.98rem; margin-bottom:12px;">Other Projects</h4>
              ${otherStudies}
            </div>
          </aside>
        </div>
      </section>
    `;

    bindFaqAccordions(container);
    const openBtn = document.getElementById("open-consent-modal-btn");
    if (openBtn) {
      openBtn.addEventListener("click", () => openConsentModal(sp.id));
    }
  }

  /* -----------------------------------------------------------------------
     Informed Consent & Configurable Google Form Modal
     ----------------------------------------------------------------------- */
  function ensureConsentModal() {
    if (document.getElementById("consent-modal-backdrop")) return;
    const modal = document.createElement("div");
    modal.id = "consent-modal-backdrop";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "consent-modal-title");
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div>
            <div style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:var(--blue-dark);">Informed Consent &amp; Survey Access</div>
            <h3 id="consent-modal-title" style="margin:2px 0 0; font-size:1.15rem;">Study Consent</h3>
          </div>
          <button type="button" class="modal-close" id="consent-modal-close" aria-label="Close modal">&times;</button>
        </div>
        <div class="modal-body" id="consent-modal-body"></div>
        <div class="modal-footer" id="consent-modal-footer"></div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("consent-modal-close").addEventListener("click", closeConsentModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeConsentModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeConsentModal();
      }
    });
  }

  function openConsentModal(subprojectId) {
    ensureConsentModal();
    const sp = DATA.subprojects.find((s) => s.id === subprojectId);
    const cfg = CONFIG[subprojectId] || { isActive: false, googleFormUrl: "", estimatedTime: "10 minutes" };
    if (!sp) return;

    const modal = document.getElementById("consent-modal-backdrop");
    const titleEl = document.getElementById("consent-modal-title");
    const bodyEl = document.getElementById("consent-modal-body");
    const footerEl = document.getElementById("consent-modal-footer");

    titleEl.textContent = `${sp.title} — Informed Consent`;

    const guardianCheckbox = cfg.requiresGuardianNote
      ? `<label class="consent-check">
           <input type="checkbox" id="consent-guardian-check">
           <span>If I am a high school student under the age of 18, I confirm that my parent or legal guardian has reviewed this information and consented to my participation.</span>
         </label>`
      : "";

    if (cfg.isActive && cfg.googleFormUrl) {
      bodyEl.innerHTML = `
        <p style="font-size:0.94rem;">
          You are invited to participate in the <strong>${sp.title}</strong> survey under the ${DATA.initiative.fullName} (${DATA.initiative.shortName}).
        </p>
        <ul class="check-list" style="font-size:0.9rem; margin-bottom:14px;">
          <li><strong>Estimated time:</strong> ${cfg.estimatedTime}</li>
          <li><strong>Voluntary:</strong> You may decline or stop at any time before submitting.</li>
          <li><strong>Confidentiality:</strong> No unnecessary personal identifiers are collected; results are reported only in aggregate.</li>
        </ul>
        <label class="consent-check">
          <input type="checkbox" id="consent-main-check">
          <span>I have read the study details and voluntarily agree to participate in this academic survey.</span>
        </label>
        ${guardianCheckbox}
      `;

      footerEl.innerHTML = `
        <button type="button" class="btn btn-secondary btn-sm" id="consent-cancel-btn">Cancel</button>
        <a href="${cfg.googleFormUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" id="consent-proceed-link" aria-disabled="true" style="opacity:0.5; pointer-events:none;">
          Continue to Google Form &nearr;
        </a>
      `;

      const mainCb = document.getElementById("consent-main-check");
      const guardCb = document.getElementById("consent-guardian-check");
      const proceedLink = document.getElementById("consent-proceed-link");

      const updateProceed = () => {
        const ok = mainCb.checked && (!guardCb || guardCb.checked);
        proceedLink.setAttribute("aria-disabled", String(!ok));
        proceedLink.style.opacity = ok ? "1" : "0.5";
        proceedLink.style.pointerEvents = ok ? "auto" : "none";
      };

      mainCb.addEventListener("change", updateProceed);
      if (guardCb) guardCb.addEventListener("change", updateProceed);
      document.getElementById("consent-cancel-btn").addEventListener("click", closeConsentModal);
    } else {
      bodyEl.innerHTML = `
        <div class="callout callout--ethics" style="margin-top:0;">
          <h4>Survey Status: Not Yet Active</h4>
          <p style="font-size:0.92rem;">
            The Google Form instrument for <strong>${sp.title}</strong> is currently under academic review and has not yet been published. No external survey link is active at this time.
          </p>
        </div>
        <p style="font-size:0.92rem;">
          <strong>Planned Participation Protocol:</strong>
        </p>
        <ul class="check-list" style="font-size:0.9rem;">
          <li><strong>Estimated completion time:</strong> ${cfg.estimatedTime}</li>
          <li><strong>Voluntary &amp; anonymous:</strong> Minimal demographic grouping only; no personal identifiers required.</li>
          ${cfg.requiresGuardianNote ? "<li><strong>Minor protection:</strong> Parental/guardian consent verification included for high school respondents.</li>" : ""}
        </ul>
      `;
      footerEl.innerHTML = `
        <a href="${resolvePath("contact.html")}" class="btn btn-secondary btn-sm">Request Launch Notification</a>
        <button type="button" class="btn btn-primary btn-sm" id="consent-close-ok">Close</button>
      `;
      document.getElementById("consent-close-ok").addEventListener("click", closeConsentModal);
    }

    modal.classList.add("open");
    document.getElementById("consent-modal-close").focus();
  }

  function closeConsentModal() {
    const modal = document.getElementById("consent-modal-backdrop");
    if (modal) modal.classList.remove("open");
  }

  /* -----------------------------------------------------------------------
     FAQ Accordions
     ----------------------------------------------------------------------- */
  function bindFaqAccordions(root = document) {
    const triggers = root.querySelectorAll(".faq-trigger");
    triggers.forEach((btn) => {
      if (btn.dataset.faqBound === "true") return;
      btn.dataset.faqBound = "true";
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.classList.toggle("open", !expanded);
      });
    });
  }

  /* -----------------------------------------------------------------------
     Team Page & Homepage Preview
     ----------------------------------------------------------------------- */
  function renderTeamList() {
    const mount = document.getElementById("team-grid");
    if (!mount) return;
    mount.innerHTML = DATA.team
      .map(
        (member) => `
        <article class="card team-card">
          <div>
            <div class="team-card-header">
              ${member.photo ? `<img class="team-avatar" src="${resolvePath(member.photo)}" alt="${member.name}" loading="lazy">` : ""}
              <div>
                <div class="team-role">
                  ${member.role}
                </div>
                <h3 style="font-size:1.14rem; margin-bottom:2px;">${member.name}</h3>
                <p style="font-size:0.85rem; font-weight:600; color:var(--text-primary); margin-bottom:0;">${member.affiliation}</p>
              </div>
            </div>
            ${member.education ? `<p class="team-education">${member.education}</p>` : ""}
            <p style="font-size:0.9rem; margin-bottom:14px;">${member.focus}</p>
          </div>
          <div class="team-card-actions">
            ${member.profileUrl ? `<a class="btn btn-secondary btn-sm" href="${member.profileUrl}" target="_blank" rel="noopener noreferrer">IIM Jammu Profile &nearr;</a>` : ""}
            ${member.email ? `<a href="mailto:${member.email}" style="font-size:0.86rem; font-weight:500;">${member.email}</a>` : ""}
          </div>
        </article>`
      )
      .join("");
  }

  /* -----------------------------------------------------------------------
     Publications & Findings Repository (with Category Filter)
     ----------------------------------------------------------------------- */
  function renderPublications() {
    const listEl = document.getElementById("publications-list");
    const filterEl = document.getElementById("publications-filters");
    if (!listEl) return;

    const categories = ["All", ...new Set(DATA.publications.map((p) => p.category))];
    let activeCat = "All";

    function draw() {
      const items = activeCat === "All"
        ? DATA.publications
        : DATA.publications.filter((p) => p.category === activeCat);

      listEl.innerHTML = items
        .map(
          (item) => `
          <article class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:10px;">
              <span class="eyebrow" style="margin-bottom:0;">${item.category}</span>
              <span class="status-pill status-pill--pending">${item.status} &bull; ${item.date}</span>
            </div>
            <h3 style="font-size:1.12rem; margin-bottom:8px;">${item.title}</h3>
            <p style="font-size:0.93rem; margin-bottom:0;">${item.summary}</p>
          </article>`
        )
        .join("");
    }

    if (filterEl) {
      filterEl.innerHTML = categories
        .map(
          (cat) => `<button type="button" class="filter-btn ${cat === activeCat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
        )
        .join("");

      filterEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          filterEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
          draw();
        });
      });
    }

    draw();
  }

  /* -----------------------------------------------------------------------
     Contact Page Interactive Inquiry Form (Client-Side Mailto Draft)
     ----------------------------------------------------------------------- */
  function bindContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("contact-form-status");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const topic = document.getElementById("contact-topic").value;
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        status.innerHTML = `<div class="callout callout--ethics"><p>Please complete your name, email address, and message before generating an inquiry.</p></div>`;
        return;
      }

      const subject = encodeURIComponent(`[AISRI Inquiry] ${topic} — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`);
      const mailto = `mailto:${DATA.initiative.contactEmail}?subject=${subject}&body=${body}`;

      status.innerHTML = `
        <div class="callout callout--info">
          <h4>Inquiry Prepared</h4>
          <p style="font-size:0.92rem; margin-bottom:10px;">
            Because this is a static academic research site with no server backend, click below to open your message in your email client, or email <strong>${DATA.initiative.contactEmail}</strong> directly.
          </p>
          <a class="btn btn-primary btn-sm" href="${mailto}">Open in Email Client</a>
        </div>
      `;
    });
  }

  /* -----------------------------------------------------------------------
     Initialize on DOM Ready
     ----------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderSubprojectGrid();
    renderSubprojectPage();
    renderTeamList();
    renderPublications();
    bindFaqAccordions();
    bindContactForm();
  });
})();
