(() => {
  const REPO_URL = "https://github.com/dbr-id/smkn";

  // Hitung kedalaman folder relatif terhadap root repository
  const pathname = window.location.pathname;
  const dirIndex = pathname.indexOf("/direktori/");

  let prefix = "./";
  if (dirIndex !== -1) {
    const afterDir = pathname.slice(dirIndex + "/direktori/".length);
    const subSegments = afterDir.split("/").filter(Boolean);
    // Contoh:
    // - direktori/galeri.html -> subSegments = ["galeri.html"] (1 level di dalam direktori) -> "../"
    // - direktori/pkl/revisi_laporan.html -> subSegments = ["pkl", "revisi_laporan.html"] (2 level) -> "../../"
    const levelsUp = subSegments.length > 0 ? subSegments.length : 1;
    prefix = "../".repeat(levelsUp);
  }

  const menus = [
    { label: "Beranda", href: `${prefix}index.html`, match: "index.html" },
    { label: "Galeri", href: `${prefix}direktori/galeri.html`, match: "galeri.html" },
    { label: "PKL", href: `${prefix}direktori/pkl/`, match: "/pkl/" },
    { label: "Revisi Laporan PKL", href: `${prefix}direktori/pkl/revisi_laporan.html`, match: "revisi_laporan.html" },
    { label: "UKK", href: `${prefix}direktori/ukk/`, match: "/ukk/" }
  ];

  const isActive = (match) => {
    if (match === "index.html") {
      return pathname.endsWith("/") || pathname.endsWith("/index.html");
    }
    return pathname.includes(match);
  };

  const navLinksHtml = menus
    .map((item) => {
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
        <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer" class="nav-link nav-repo">
          Repo GitHub ↗
        </a>
      </nav>
    </div>
  `;

  // Sisipkan di paling atas <body>
  document.body.prepend(headerEl);

  const navToggle = headerEl.querySelector("#navToggle");
  const navLinks = headerEl.querySelector("#navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
})();
