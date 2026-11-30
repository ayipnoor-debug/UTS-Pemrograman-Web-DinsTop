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
      <button type="button" id="indexLogoutBtn" class="btn btn-cream-outline px-3 py-1">
        <i class="bi bi-box-arrow-right me-1"></i>Logout
      </button>
    `;

    const logoutBtn = document.getElementById("indexLogoutBtn");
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

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderInfoCards(selectedCategory = "Semua") {
  const container = document.getElementById("infoCardsContainer");
  if (!container || typeof DINSTOP_INFO_DATA === "undefined") {
    return;
  }

  const filteredItems =
    selectedCategory === "Semua"
      ? DINSTOP_INFO_DATA
      : DINSTOP_INFO_DATA.filter((item) => item.kategori === selectedCategory);

  // Percabangan if jika kategori tidak memiliki data
  if (filteredItems.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="cream-surface-card text-center py-5">
          <p class="auth-subtitle mb-0">Belum ada informasi pada kategori ini.</p>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredItems
    .map(
      (item) => `
      <div class="col-md-6">
        <article class="info-card-cream">
          <div class="info-card-banner">
            <div>
              <span class="brand-badge mb-1">${escapeHtml(item.kategori)}</span>
              <div class="small text-muted-cream">${escapeHtml(item.tanggal)}</div>
            </div>
            <span class="nav-tag-cream">${escapeHtml(item.tagSingkat)}</span>
          </div>

          <div class="p-4 d-flex flex-column flex-grow-1 justify-content-between">
            <div>
              <h2 class="info-card-title mb-2">${escapeHtml(item.judul)}</h2>
              <p class="small text-muted-cream mb-4">${escapeHtml(item.ringkasan)}</p>
            </div>

            <div class="pt-3 border-top border-cream-soft d-flex align-items-center justify-content-between">
              <span class="small text-muted-cream">
                <i class="bi bi-sparkles me-1"></i>Din's Top &bull; J&amp;J
              </span>
              <a
                href="detail.html?id=${encodeURIComponent(item.id)}"
                class="btn btn-cream-primary px-3 py-2 small fw-semibold"
              >
                Baca Detail <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSessionArea();
  renderInfoCards("Semua");

  const filterButtons = document.querySelectorAll("#categoryFilterGroup .filter-btn-cream");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-category") || "Semua";
      renderInfoCards(category);
    });
  });
});