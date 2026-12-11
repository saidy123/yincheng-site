/**
 * Homepage dynamic rendering & interactive behaviors
 */
(function initHome() {
  const data = window.SITE_DATA;
  if (!data) return;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ----------------------------------------------------------------------
     1. Hero Copy, Persona Switcher & Live Standing Tachie Wardrobe Stage
     ---------------------------------------------------------------------- */
  const displayName = data.profile.nickname
    ? `${data.profile.nickname}（${data.profile.realName}）`
    : data.profile.realName;

  document.title = `${data.profile.siteTitle}｜${data.profile.roleHeadline}`;
  const brandNameEl = document.getElementById("brand-name-text");
  if (brandNameEl) brandNameEl.textContent = data.profile.nickname || data.profile.realName;
  const footerBrand = document.getElementById("footer-brand");
  if (footerBrand) footerBrand.textContent = data.profile.siteTitle;

  document.getElementById("hero-code-note").textContent = data.profile.heroNote;
  const heroMain = data.profile.heroTitleMain || data.profile.roleHeadline;
  const heroSub = data.profile.heroTitleSub || "";
  document.getElementById("hero-title").innerHTML = heroSub
    ? `<span class="hero-title-main">${esc(heroMain)}</span><span class="hero-title-accent">${esc(heroSub)}</span>`
    : esc(heroMain);
  document.getElementById("hero-subtitle").textContent = data.profile.subTitle;

  // Dual Persona Card
  const personaBox = document.getElementById("persona-switcher");
  const personaBadge = document.getElementById("persona-badge");
  const personaQuote = document.getElementById("persona-quote");
  const personaTags = document.getElementById("persona-tags");
  const personaMood = document.getElementById("persona-mood");

  function renderPersona(mode) {
    const p = data.profile.personas[mode] || data.profile.personas.sweet;
    personaBox.dataset.mode = mode;
    personaBadge.textContent = p.badge;
    personaQuote.textContent = p.quote;
    personaMood.textContent = p.currentMood;
    const chipClass = mode === "dev" ? "chip sky" : "chip";
    personaTags.innerHTML = p.tags.map((t) => `<span class="${chipClass}">${esc(t)}</span>`).join("");

    document.querySelectorAll(".persona-tab-btn").forEach((btn) => {
      const isActive = btn.dataset.persona === mode;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  renderPersona("sweet");
  document.querySelectorAll(".persona-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderPersona(btn.dataset.persona));
  });

  // Live Standing Tachie Wardrobe Switcher
  const heroImg = document.getElementById("hero-portrait-img");
  const heroCaption = document.getElementById("hero-caption-line");
  const heroSkinTag = document.getElementById("hero-skin-tag");
  const wardrobeBar = document.getElementById("hero-wardrobe-bar");
  const wardrobe = data.profile.heroWardrobe || [];

  function selectHeroSkin(skinId, immediate) {
    const skin = wardrobe.find((w) => w.id === skinId) || wardrobe[0];
    if (!skin) return;

    wardrobeBar.querySelectorAll(".wardrobe-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.skin === skin.id);
    });

    if (immediate) {
      heroImg.src = skin.image;
      heroImg.alt = `${displayName} · ${skin.caption}`;
      heroCaption.textContent = skin.caption;
      heroSkinTag.textContent = skin.tag;
      return;
    }

    heroImg.classList.add("switching");
    setTimeout(() => {
      heroImg.src = skin.image;
      heroImg.alt = `${displayName} · ${skin.caption}`;
      heroCaption.textContent = skin.caption;
      heroSkinTag.textContent = skin.tag;
      heroImg.onload = () => heroImg.classList.remove("switching");
      setTimeout(() => heroImg.classList.remove("switching"), 180);
    }, 140);
  }

  wardrobeBar.innerHTML = wardrobe
    .map(
      (w, idx) =>
        `<button type="button" class="wardrobe-btn${idx === 0 ? " active" : ""}" data-skin="${esc(w.id)}" id="hero-skin-${esc(w.id)}">${esc(w.label)}</button>`
    )
    .join("");

  wardrobeBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".wardrobe-btn");
    if (!btn) return;
    selectHeroSkin(btn.dataset.skin, false);
  });
  if (wardrobe.length) selectHeroSkin(wardrobe[0].id, true);

  // Hero Stats
  document.getElementById("hero-stats").innerHTML = data.profile.stats
    .map(
      (s) => `
      <div class="stat-card">
        <span class="stat-value">${esc(s.value)}</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`
    )
    .join("");

  /* ----------------------------------------------------------------------
     2. Lookbook Filter Gallery & Immersive Lightbox
     ---------------------------------------------------------------------- */
  const filtersMount = document.getElementById("lookbook-filters");
  const lookGrid = document.getElementById("lookbook-grid");
  let activeCategory = "all";
  let currentFiltered = data.lookbookItems.slice();
  let lightboxIndex = 0;

  filtersMount.innerHTML = data.lookbookCategories
    .map(
      (c) =>
        `<button type="button" class="filter-pill${c.id === "all" ? " active" : ""}" data-category="${esc(c.id)}" id="filter-${esc(c.id)}">${esc(c.label)}</button>`
    )
    .join("");

  const VALID_TONES = new Set(["sky", "matcha", "violet", "amber", "indigo", "obsidian"]);
  function toneClass(tone) {
    return VALID_TONES.has(tone) ? ` ${tone}` : "";
  }

  function renderLookbook() {
    currentFiltered =
      activeCategory === "all"
        ? data.lookbookItems.slice()
        : data.lookbookItems.filter((item) => item.category === activeCategory);

    lookGrid.innerHTML = currentFiltered
      .map((item, idx) => {
        const chipTone = toneClass(item.tagTone);
        return `
        <button type="button" class="look-card" data-look-index="${idx}" id="look-card-${esc(item.id)}">
          <div class="look-img-box">
            <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
            <span class="look-overlay-hint">查看 OOTD 清单</span>
          </div>
          <div class="look-meta">
            <span class="chip${chipTone}">${esc(item.categoryLabel)}</span>
            <span class="look-date">${esc(item.date)}</span>
          </div>
          <h3 class="look-title">${esc(item.title)}</h3>
          <p class="look-caption">${esc(item.caption)}</p>
        </button>`;
      })
      .join("");
  }

  filtersMount.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    filtersMount.querySelectorAll(".filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === activeCategory);
    });
    renderLookbook();
  });

  renderLookbook();

  // Lightbox Modal
  const lbModal = document.getElementById("lightbox-modal");
  const lbImg = document.getElementById("lightbox-img");
  const lbCat = document.getElementById("lightbox-cat");
  const lbTitle = document.getElementById("lightbox-title");
  const lbSub = document.getElementById("lightbox-sub");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbOotd = document.getElementById("lightbox-ootd");

  const OOTD_LABELS = [
    ["top", "上衣 / 礼服"],
    ["skirt", "裙摆 / 下装"],
    ["wig", "发型 / 发饰"],
    ["shoes", "鞋袜 / 配饰"],
    ["makeup", "妆容关键词"]
  ];

  function populateLightbox(idx) {
    if (!currentFiltered.length) return;
    lightboxIndex = (idx + currentFiltered.length) % currentFiltered.length;
    const item = currentFiltered[lightboxIndex];
    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbCat.textContent = item.categoryLabel;
    lbCat.className = "chip" + toneClass(item.tagTone);
    lbTitle.textContent = item.title;
    lbSub.textContent = `${item.date} · ${item.location}`;
    lbCaption.textContent = item.caption;
    lbOotd.innerHTML = OOTD_LABELS.map(([key, label]) => {
      const val = item.ootd && item.ootd[key];
      return val
        ? `<li><span class="ootd-key">${esc(label)}</span><span class="ootd-val">${esc(val)}</span></li>`
        : "";
    }).join("");
  }

  function openLightbox(idx) {
    populateLightbox(idx);
    lbModal.hidden = false;
    requestAnimationFrame(() => lbModal.classList.add("open"));
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lbModal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!lbModal.classList.contains("open")) lbModal.hidden = true;
    }, 260);
  }

  lookGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".look-card");
    if (!card) return;
    openLightbox(Number(card.dataset.lookIndex));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => populateLightbox(lightboxIndex - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => populateLightbox(lightboxIndex + 1));
  lbModal.addEventListener("click", (e) => {
    if (e.target === lbModal) closeLightbox();
  });

  /* ----------------------------------------------------------------------
     3. Beauty Notes & Dev Desk Gear Tabs
     ---------------------------------------------------------------------- */
  const beautyGrid = document.getElementById("beauty-notes-grid");
  beautyGrid.innerHTML = data.beautyNotes
    .map(
      (note, i) => `
      <article class="note-card">
        <div><span class="chip">${esc(note.tag)}</span></div>
        <h3>${esc(note.title)}</h3>
        <p>${esc(note.summary)}</p>
        <ul class="note-details" id="note-detail-${esc(note.id)}"${i > 0 ? " hidden" : ""}>
          ${note.details.map((d) => `<li>${esc(d)}</li>`).join("")}
        </ul>
        <button type="button" class="note-toggle-btn" data-target="note-detail-${esc(note.id)}" aria-expanded="${i === 0 ? "true" : "false"}">
          ${i === 0 ? "收起实操小贴士 ↑" : "展开实操小贴士 ↓"}
        </button>
      </article>`
    )
    .join("");

  beautyGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".note-toggle-btn");
    if (!btn) return;
    const list = document.getElementById(btn.dataset.target);
    if (!list) return;
    const isHidden = list.hidden;
    list.hidden = !isHidden;
    btn.setAttribute("aria-expanded", String(isHidden));
    btn.textContent = isHidden ? "收起实操小贴士 ↑" : "展开实操小贴士 ↓";
  });

  document.getElementById("beauty-favorites-strip").innerHTML = data.beautyFavorites
    .map(
      (fav) => `
      <div class="fav-item">
        <span class="fav-item-cat">${esc(fav.category)}</span>
        <h4>${esc(fav.name)}</h4>
        <p>${esc(fav.note)}</p>
      </div>`
    )
    .join("");

  const desk = data.devGear;
  document.getElementById("desk-showcase").innerHTML = `
    <div class="desk-photo-card">
      <img src="${esc(desk.image)}" alt="二次元粉蓝程序员治愈桌搭" loading="lazy" />
      <p class="desk-photo-caption">${esc(desk.imageCaption)}</p>
    </div>
    <div>
      <p class="desk-intro">${esc(desk.intro)}</p>
      <div class="desk-list">
        ${desk.items
          .map(
            (item) => `
            <article class="desk-item">
              <div class="desk-item-head">
                <span class="chip sky">${esc(item.category)}</span>
                <span class="desk-item-spec">${esc(item.spec)}</span>
              </div>
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.note)}</p>
            </article>`
          )
          .join("")}
      </div>
    </div>`;

  const gearTabBtns = document.querySelectorAll(".gear-tab-btn");
  const panelBeauty = document.getElementById("gear-panel-beauty");
  const panelDev = document.getElementById("gear-panel-dev");

  gearTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.gearTab;
      gearTabBtns.forEach((b) => {
        const active = b.dataset.gearTab === target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panelBeauty.hidden = target !== "beauty";
      panelDev.hidden = target !== "dev";
    });
  });

  /* ----------------------------------------------------------------------
     4. Hobbies Wall
     ---------------------------------------------------------------------- */
  document.getElementById("hobbies-grid").innerHTML = data.hobbies
    .map((h) => {
      const tone = h.accent === "sky" ? " sky" : h.accent === "matcha" ? " matcha" : "";
      const extra = h.playlist
        ? `<div class="playlist-box">
            ${h.playlist
              .map(
                (p) =>
                  `<div class="playlist-row"><span class="playlist-mode">${esc(p.mode)}</span><span class="playlist-track">${esc(p.track)}</span></div>`
              )
              .join("")}
           </div>`
        : `<div class="hobby-chips">${(h.chips || []).map((c) => `<span class="chip${tone}">${esc(c)}</span>`).join("")}</div>`;

      return `
        <article class="hobby-card reveal">
          <div><span class="chip${tone}">${esc(h.tag)}</span></div>
          <h3>${esc(h.title)}</h3>
          <p>${esc(h.description)}</p>
          ${extra}
        </article>`;
    })
    .join("");

  /* ----------------------------------------------------------------------
     5. Dual-Life Timeline & Journal Reader
     ---------------------------------------------------------------------- */
  document.getElementById("timeline-list").innerHTML = data.timeline
    .map(
      (node) => `
      <li class="timeline-item" data-type="${esc(node.type)}">
        <span class="timeline-period">${esc(node.period)}</span>
        <h3>${esc(node.title)}</h3>
        <p>${esc(node.text)}</p>
      </li>`
    )
    .join("");

  const journalMount = document.getElementById("journal-cards");
  journalMount.innerHTML = data.journalPosts
    .map(
      (post) => `
      <button type="button" class="journal-card" data-post-id="${esc(post.id)}" id="journal-${esc(post.id)}">
        <div class="journal-card-meta">
          <span class="chip">${esc(post.tag)}</span>
          <span>${esc(post.date)} · ${esc(post.readTime)}</span>
        </div>
        <h3>${esc(post.title)}</h3>
        <p>${esc(post.excerpt)}</p>
        <span class="journal-read-more">阅读完整随笔 →</span>
      </button>`
    )
    .join("");

  const readerModal = document.getElementById("reader-modal");
  function openReader(postId) {
    const post = data.journalPosts.find((p) => p.id === postId);
    if (!post) return;
    document.getElementById("reader-tag").textContent = post.tag;
    document.getElementById("reader-title").textContent = post.title;
    document.getElementById("reader-meta").textContent = `${post.date} · ${post.readTime}`;
    document.getElementById("reader-content").innerHTML = post.paragraphs
      .map((para) => `<p>${esc(para)}</p>`)
      .join("");
    readerModal.hidden = false;
    requestAnimationFrame(() => readerModal.classList.add("open"));
    document.body.style.overflow = "hidden";
  }

  function closeReader() {
    readerModal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!readerModal.classList.contains("open")) readerModal.hidden = true;
    }, 260);
  }

  journalMount.addEventListener("click", (e) => {
    const card = e.target.closest(".journal-card");
    if (!card) return;
    openReader(card.dataset.postId);
  });

  document.getElementById("reader-close").addEventListener("click", closeReader);
  readerModal.addEventListener("click", (e) => {
    if (e.target === readerModal) closeReader();
  });

  /* ----------------------------------------------------------------------
     6. Hardcore Projects Grid & AI Sharing
     ---------------------------------------------------------------------- */
  document.getElementById("work-heading").textContent = data.aboutWork.heading;
  document.getElementById("work-subheading").textContent = data.aboutWork.subheading;
  document.getElementById("work-methodology").textContent = data.aboutWork.methodology;

  document.getElementById("projects-grid").innerHTML = data.projects
    .map(
      (proj, idx) => `
      <a href="project.html?id=${encodeURIComponent(proj.slug)}" class="project-card" id="project-card-${esc(proj.slug)}">
        <div class="project-card-top">
          <span class="chip sky">${esc(proj.category)}</span>
          <span class="project-index">0${idx + 1}</span>
        </div>
        <h3>${esc(proj.name)}</h3>
        <p>${esc(proj.summary)}</p>
        <div class="project-card-foot">
          <span>${esc(proj.badge)}</span>
          <span>查看详情 →</span>
        </div>
      </a>`
    )
    .join("");

  document.getElementById("sharing-headline").textContent = data.aiSharing.headline;
  document.getElementById("sharing-intro").textContent = data.aiSharing.intro;
  document.getElementById("sharing-handover").textContent = `实操落地亮点：${data.aiSharing.handoverNote}`;
  document.getElementById("sharing-grid").innerHTML = data.aiSharing.sessions
    .map(
      (s) => `
      <article class="sharing-card">
        <div><span class="chip matcha">${esc(s.tool)}</span></div>
        <h4>${esc(s.audience)}</h4>
        <p>${esc(s.focus)}</p>
      </article>`
    )
    .join("");

  /* ----------------------------------------------------------------------
     7. FAQ Accordion & Social Cards
     ---------------------------------------------------------------------- */
  const faqMount = document.getElementById("faq-list");
  faqMount.innerHTML = data.faqs
    .map(
      (item, idx) => `
      <div class="faq-item${idx === 0 ? " open" : ""}" id="faq-item-${idx}">
        <button type="button" class="faq-btn" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faq-ans-${idx}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-ans-${idx}"${idx === 0 ? "" : " hidden"}>${esc(item.a)}</div>
      </div>`
    )
    .join("");

  faqMount.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-btn");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const ans = document.getElementById(btn.getAttribute("aria-controls"));
    const willOpen = !item.classList.contains("open");
    item.classList.toggle("open", willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
    ans.hidden = !willOpen;
  });

  const socialsMount = document.getElementById("socials-grid");
  socialsMount.innerHTML = data.socials
    .map((s) => {
      const actionEl = s.copyValue
        ? `<button type="button" class="social-action" data-copy="${esc(s.copyValue)}" id="copy-email-btn">${esc(s.actionLabel)}</button>`
        : s.url && s.url !== "#connect"
          ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="social-action">${esc(s.actionLabel)} ↗</a>`
          : `<button type="button" class="social-action" data-pending="${esc(s.name)}">${esc(s.actionLabel)}</button>`;

      return `
        <article class="social-card">
          <div class="social-card-top">
            <h3>${esc(s.name)}</h3>
            <span class="chip${s.tag === "Code" ? " sky" : s.tag === "Mail" ? " matcha" : ""}">${esc(s.tag)}</span>
          </div>
          <span class="social-handle">${esc(s.handle)}</span>
          <p class="social-desc">${esc(s.desc)}</p>
          ${actionEl}
        </article>`;
    })
    .join("");

  socialsMount.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const val = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(
          () => showToast(`已复制邮箱：${val}`),
          () => showToast(`邮箱地址：${val}`)
        );
      } else {
        showToast(`邮箱地址：${val}`);
      }
      return;
    }
    const pendingBtn = e.target.closest("[data-pending]");
    if (pendingBtn) {
      showToast(`可在 js/data.js 中填入你的真实${pendingBtn.dataset.pending}主页链接 ✨`);
    }
  });

  /* ----------------------------------------------------------------------
     8. Keyboard Shortcuts, Mobile Nav & Scroll Reveal
     ---------------------------------------------------------------------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lbModal.hidden) closeLightbox();
      if (!readerModal.hidden) closeReader();
    } else if (!lbModal.hidden && e.key === "ArrowLeft") {
      populateLightbox(lightboxIndex - 1);
    } else if (!lbModal.hidden && e.key === "ArrowRight") {
      populateLightbox(lightboxIndex + 1);
    }
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  mobileBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      mobileNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    }
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
