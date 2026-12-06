(() => {
  const STYLE_ID = "rpl-navbar-injected-style";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .rpl-nav {
        position: sticky;
        top: 0;
        z-index: 999;
        width: 100%;
        background: rgba(15, 36, 86, 0.72);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.22);
        box-shadow: 0 10px 26px rgba(10, 28, 70, 0.22);
        font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      }

      .rpl-nav-inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 12px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }

      .rpl-nav-brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: #ffffff;
        text-decoration: none;
        font-weight: 800;
        font-size: 0.98rem;
        letter-spacing: -0.01em;
        white-space: nowrap;
      }

      .rpl-nav-code {
        font-family: "Fira Code", monospace;
        font-size: 0.8rem;
        font-weight: 700;
        background: #c2e0ff;
        color: #4a2c82;
        padding: 4px 9px;
        border-radius: 8px;
      }

      .rpl-nav-toggle {
        display: none;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: #ffffff;
        font-size: 1.1rem;
        line-height: 1;
        padding: 7px 12px;
        border-radius: 10px;
        cursor: pointer;
      }

      .rpl-nav-links {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .rpl-nav-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: rgba(255, 255, 255, 0.92);
        text-decoration: none;
        font-size: 0.86rem;
        font-weight: 700;
        line-height: 1.2;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.06);
        cursor: pointer;
        font-family: inherit;
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        white-space: nowrap;
      }

      .rpl-nav-link:hover {
        background: rgba(255, 255, 255, 0.18);
        border-color: rgba(255, 255, 255, 0.3);
        color: #ffffff;
      }

      .rpl-nav-link.is-active {
        background: #ffffff;
        color: #3730a3;
        border-color: #ffffff;
        box-shadow: 0 6px 16px rgba(12, 32, 74, 0.22);
      }

      .rpl-nav-drop {
        position: relative;
      }

      .rpl-nav-caret {
        font-size: 0.72rem;
        transition: transform 0.2s ease;
      }

      .rpl-nav-drop.is-open .rpl-nav-caret {
        transform: rotate(180deg);
      }

      .rpl-nav-menu {
        display: none;
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        min-width: 210px;
        background: #ffffff;
        color: #0f172a;
        border-radius: 14px;
        padding: 6px;
        border-top: 4px solid #3730a3;
        box-shadow: 0 18px 36px rgba(12, 32, 74, 0.28);
        flex-direction: column;
        gap: 3px;
        z-index: 1000;
      }

      .rpl-nav-drop.is-open .rpl-nav-menu {
        display: flex;
      }

      .rpl-nav-menu a {
        color: #1e293b;
        text-decoration: none;
        font-size: 0.84rem;
        font-weight: 700;
        padding: 9px 12px;
        border-radius: 10px;
        transition: background 0.15s ease, color 0.15s ease;
      }

      .rpl-nav-menu a:hover {
        background: #eef2ff;
        color: #3730a3;
      }

      @media (max-width: 760px) {
        .rpl-nav-toggle {
          display: inline-flex;
        }

        .rpl-nav-links {
          display: none;
          width: 100%;
          flex-direction: column;
          align-items: stretch;
          padding-top: 8px;
        }

        .rpl-nav-links.is-open {
          display: flex;
        }

        .rpl-nav-link {
          width: 100%;
          justify-content: space-between;
          border-radius: 12px;
        }

        .rpl-nav-menu {
          position: static;
          box-shadow: none;
          background: rgba(255, 255, 255, 0.14);
          border-top: none;
          border: 1px solid rgba(255, 255, 255, 0.22);
          margin-top: 6px;
        }

        .rpl-nav-menu a {
          color: #ffffff;
        }

        .rpl-nav-menu a:hover {
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
        }
      }
    `;
    document.head.appendChild(style);
  }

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
    { type: "link", label: "Beranda", href: `${prefix}index.html`, match: "index.html" },
    { type: "link", label: "Galeri", href: `${prefix}direktori/galeri.html`, match: "galeri.html" },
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

  const linksHtml = menus
    .map((item, i) => {
      const active = isActive(item.match) ? " is-active" : "";
      if (item.type === "dropdown") {
        const dropId = `rplNavDrop${i}`;
        const itemsHtml = item.children
          .map((c) => `<a href="${c.href}">${c.label}</a>`)
          .join("");
        return `
          <div class="rpl-nav-drop" data-rpl-drop>
            <button type="button" class="rpl-nav-link${active}" aria-expanded="false" aria-controls="${dropId}">
              <span>${item.label}</span>
              <span class="rpl-nav-caret" aria-hidden="true">▾</span>
            </button>
            <div class="rpl-nav-menu" id="${dropId}">${itemsHtml}</div>
          </div>
        `;
      }
      return `<a href="${item.href}" class="rpl-nav-link${active}">${item.label}</a>`;
    })
    .join("");

  const header = document.createElement("header");
  header.className = "rpl-nav";
  header.innerHTML = `
    <div class="rpl-nav-inner">
      <a href="${prefix}index.html" class="rpl-nav-brand">
        <span class="rpl-nav-code">&lt;/&gt;</span>
        <span>RPL SMKN Kasomalang</span>
      </a>
      <button type="button" class="rpl-nav-toggle" id="rplNavToggle" aria-label="Menu navigasi" aria-expanded="false">☰</button>
      <nav class="rpl-nav-links" id="rplNavLinks" aria-label="Navigasi utama">${linksHtml}</nav>
    </div>
  `;

  document.body.prepend(header);

  const toggleBtn = header.querySelector("#rplNavToggle");
  const navLinks = header.querySelector("#rplNavLinks");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const opened = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(opened));
    });
  }

  const drops = header.querySelectorAll("[data-rpl-drop]");
  drops.forEach((drop) => {
    const btn = drop.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !drop.classList.contains("is-open");
      drops.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector("button");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        drop.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", () => {
    drops.forEach((drop) => {
      drop.classList.remove("is-open");
      const btn = drop.querySelector("button");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });
})();
