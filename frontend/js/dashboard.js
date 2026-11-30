document.addEventListener("DOMContentLoaded", () => {
  const rawSession = localStorage.getItem("dinstop_session");
  let sessionData = null;

  // Percabangan if untuk membaca data sesi dari localStorage secara aman
  if (rawSession) {
    try {
      sessionData = JSON.parse(rawSession);
    } catch (error) {
      sessionData = null;
    }
  }

  // Percabangan if untuk melindungi halaman Menu Utama jika belum login
  if (!sessionData || !sessionData.nama_user) {
    window.location.href = "login.html";
    return;
  }

  const navUserNameEl = document.getElementById("navUserName");
  const welcomeUserNameEl = document.getElementById("welcomeUserName");
  const sessionUserIdEl = document.getElementById("sessionUserId");

  if (navUserNameEl) {
    navUserNameEl.textContent = sessionData.nama_user;
  }

  if (welcomeUserNameEl) {
    welcomeUserNameEl.textContent = sessionData.nama_user;
  }

  if (sessionUserIdEl) {
    sessionUserIdEl.textContent = sessionData.id_user || "-";
  }

  const handleLogout = () => {
    localStorage.removeItem("dinstop_session");
    window.location.href = "login.html";
  };

  const logoutBtn = document.getElementById("logoutBtn");
  const logoutCardBtn = document.getElementById("logoutCardBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout);
  }

  if (logoutCardBtn) {
    logoutCardBtn.addEventListener("click", handleLogout);
  }
});