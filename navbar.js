(() => {
  const pathname = window.location.pathname;
  const dirIndex = pathname.indexOf("/direktori/");

  let prefix = "./";
  if (dirIndex !== -1) {
    const afterDir = pathname.slice(dirIndex + "/direktori/".length);
    const subSegments = afterDir.split("/").filter(Boolean);
    const levelsUp = subSegments.length > 0 ? subSegments.length : 1;
    prefix = "../".repeat(levelsUp);
  }

  const menus = [
    {
      type: "link",
      label: "Beranda",
      href: `${prefix}index.html`,
      match: "index.html"
    },
    {
      type: "link",
      label: "Galeri",
      href: `${prefix}direktori/galeri.html`,
      match: "galeri.html"
    },
    {
      type: "dropdown",
      label: "PKL",
      match: "/pkl/",
      children: [
        { label: "Direktori PKL", href: `${prefix}direktori/pkl/` },
        { label: "Revisi Laporan PKL", href: `${prefix}direktori/pkl/revisi_laporan.html` }
      ]
    },
    {
      type: "dropdown",
      label: "UKK",
      match: "/ukk/",
      children: [
        { label: "Direktori UKK", href: `${prefix}direktori/ukk/` }
      ]
    }
  ];

  const isActive = (match) => {
    if (!match) return false;
    if (match === "index.html") {
      return pathname.endsWith("/") || pathname.endsWith("/index.html");
    }
    return pathname.includes(match);
  };

  const navLinksHtml = menus
    .map((item, idx) => {
      if (item.type === "dropdown") {
        const activeClass = isActive(item.match) ? " active" : "";
        const dropId = `navDrop${idx}`;
        const subItemsHtml = item.children
          .map((child) => `<a href="${child.href}" class="nav-drop-item">${child.label}</a>`)
          .join("");

        return `
          <div class="nav-dropdown${activeClass}" data-dropdown>
            <button type="button" class="nav-link nav-drop-btn${activeClass}" aria-expanded="false" aria-controls="${dropId}">
              <span>${item.label}</span>
              <span class="nav-caret" aria-hidden="true">▾</span>
            </button>
            <div class="nav-drop-menu" id="${dropId}">
              ${subItemsHtml}
            </div>
          </div>
        `;
      }

      const activeClass = isActive(item.match) ? " active" : "";
      return `<a href="${item.href}" class="nav-link${activeClass}">${item.label}</a>`;
    })
    .join("");

  const headerEl = document.createElement("header");
  headerEl.className = "site-nav";
  headerEl.innerHTML = `
    <div class="nav-inner">
      <a href="${prefix}index.html" class="nav-brand">
        <span class="nav-code">&lt;/&gt;</span>
        <span>RPL SMKN Kasomalang</span>
      </a>

      <button type="button" class="nav-toggle" id="navToggle" aria-label="Buka menu navigasi" aria-expanded="false">
        ☰
      </button>

      <nav class="nav-links" id="navLinks" aria-label="Navigasi utama">
        ${navLinksHtml}
      </nav>
    </div>
  `;

  document.body.prepend(headerEl);

  const navToggle = headerEl.querySelector("#navToggle");
  const navLinks = headerEl.querySelector("#navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const dropdowns = headerEl.querySelectorAll("[data-dropdown]");
  dropdowns.forEach((drop) => {
    const btn = drop.querySelector(".nav-drop-btn");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !drop.classList.contains("open");

      dropdowns.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".nav-drop-btn");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        drop.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", () => {
    dropdowns.forEach((drop) => {
      drop.classList.remove("open");
      const btn = drop.querySelector(".nav-drop-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });
})();
