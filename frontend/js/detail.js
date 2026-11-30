function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderSessionArea() {
  const sessionArea = document.getElementById("navSessionArea");
  if (!sessionArea) {
    return;
  }

  let sessionData = null;
  const rawSession = localStorage.getItem("dinstop_session");

  // Percabangan if untuk membaca data sesi pengguna jika tersedia
  if (rawSession) {
    try {
      sessionData = JSON.parse(rawSession);
    } catch (error) {
      sessionData = null;
    }
  }

  if (sessionData && sessionData.nama_user) {
    sessionArea.innerHTML = `
      <span class="user-pill">
        <i class="bi bi-person-check me-1"></i>${escapeHtml(sessionData.nama_user)}
      </span>
      <button type="button" id="detailLogoutBtn" class="btn btn-cream-outline px-3 py-1">
        <i class="bi bi-box-arrow-right me-1"></i>Logout
      </button>
    `;

    const logoutBtn = document.getElementById("detailLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("dinstop_session");
        window.location.href = "login.html";
      });
    }
  } else {
    sessionArea.innerHTML = `
      <a href="login.html" class="btn btn-cream-primary px-3 py-1 fw-medium">
        <i class="bi bi-box-arrow-in-right me-1"></i>Login
      </a>
    `;
  }
}

function renderNotFound(container) {
  container.innerHTML = `
    <article class="detail-article-card text-center py-5">
      <span class="brand-badge mb-2">INFORMASI TIDAK DITEMUKAN</span>
      <h1 class="detail-title mt-2 mb-2">Data Informasi Belum Tersedia</h1>
      <p class="detail-lead mb-4">
        Parameter informasi yang Anda pilih tidak ditemukan atau belum terdaftar pada katalog Din's Top.
      </p>
      <a href="index.html" class="btn btn-cream-primary px-4 py-2 fw-semibold">
        <i class="bi bi-grid me-2"></i>Kembali ke Halaman Utama
      </a>
    </article>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderSessionArea();

  const container = document.getElementById("detailContentContainer");
  if (!container || typeof DINSTOP_INFO_DATA === "undefined") {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  const selectedId = Number(idParam);

  // Percabangan if untuk mencocokkan ID dari URL dengan data informasi
  const selectedItem = DINSTOP_INFO_DATA.find((item) => item.id === selectedId);

  if (!idParam || Number.isNaN(selectedId) || !selectedItem) {
    renderNotFound(container);
    return;
  }

  document.title = `${selectedItem.judul} — Din's Top | J&J Cosmetics`;

  const currentIndex = DINSTOP_INFO_DATA.findIndex((item) => item.id === selectedItem.id);
  const prevItem = currentIndex > 0 ? DINSTOP_INFO_DATA[currentIndex - 1] : null;
  const nextItem =
    currentIndex < DINSTOP_INFO_DATA.length - 1 ? DINSTOP_INFO_DATA[currentIndex + 1] : null;

  const paragraphsHtml = selectedItem.konten
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");

  const highlightsHtml = selectedItem.keunggulan
    .map(
      (point) => `
      <li>
        <i class="bi bi-check-circle-fill"></i>
        <span>${escapeHtml(point)}</span>
      </li>
    `
    )
    .join("");

  const prevButtonHtml = prevItem
    ? `
      <a href="detail.html?id=${encodeURIComponent(prevItem.id)}" class="btn btn-cream-outline px-3 py-2">
        <i class="bi bi-chevron-left me-1"></i>Sebelumnya
      </a>
    `
    : `<span></span>`;

  const nextButtonHtml = nextItem
    ? `
      <a href="detail.html?id=${encodeURIComponent(nextItem.id)}" class="btn btn-cream-primary px-3 py-2 fw-medium">
        Berikutnya<i class="bi bi-chevron-right ms-1"></i>
      </a>
    `
    : `<span></span>`;

  container.innerHTML = `
    <article class="detail-article-card">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div class="d-flex flex-wrap align-items-center gap-2">
          <span class="brand-badge">${escapeHtml(selectedItem.kategori)}</span>
          <span class="nav-tag-cream">${escapeHtml(selectedItem.tagSingkat)}</span>
        </div>
        <span class="small text-muted-cream">
          <i class="bi bi-calendar3 me-1"></i>${escapeHtml(selectedItem.tanggal)}
        </span>
      </div>

      <h1 class="detail-title mb-3">${escapeHtml(selectedItem.judul)}</h1>
      <p class="detail-lead pb-4 mb-4 border-bottom border-cream-soft">
        ${escapeHtml(selectedItem.ringkasan)}
      </p>

      <div class="detail-body-text mb-4">
        ${paragraphsHtml}
      </div>

      <div class="highlight-cream-box mb-4">
        <h2 class="h6 fw-semibold mb-3">
          <i class="bi bi-sparkles me-2 auth-link"></i>Poin Utama &amp; Keunggulan
        </h2>
        <ul class="highlight-list">
          ${highlightsHtml}
        </ul>
      </div>

      <div class="pt-3 border-top border-cream-soft d-flex flex-wrap align-items-center justify-content-between gap-2">
        ${prevButtonHtml}
        <a href="index.html" class="small auth-link fw-semibold">Lihat Semua Informasi</a>
        ${nextButtonHtml}
      </div>
    </article>
  `;
});