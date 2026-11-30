const LOGIN_API_URL = "../backend/api/login.php";
const REGISTER_API_URL = "../backend/api/register.php";

function showAlert(elementId, message, type) {
  const alertBox = document.getElementById(elementId);
  if (!alertBox) {
    return;
  }
  alertBox.className = `alert alert-${type} small py-2 px-3 rounded-3`;
  alertBox.textContent = message;
}

function bindPasswordToggle(buttonId, inputId, iconId) {
  const toggleBtn = document.getElementById(buttonId);
  const passwordInput = document.getElementById(inputId);
  const toggleIcon = document.getElementById(iconId);

  if (toggleBtn && passwordInput && toggleIcon) {
    toggleBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      toggleIcon.className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Toggle password pada halaman Login
  bindPasswordToggle("togglePassword", "loginPassword", "togglePasswordIcon");

  // Toggle password pada halaman Registrasi
  bindPasswordToggle("toggleRegPassword", "regPassword", "toggleRegPasswordIcon");
  bindPasswordToggle("toggleRegConfirm", "regConfirmPassword", "toggleRegConfirmIcon");

  // Logika Halaman Login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const namaUserValue = document.getElementById("loginUsername").value.trim();
      const passwordValue = document.getElementById("loginPassword").value;

      // Percabangan if untuk validasi input kosong saat login
      if (namaUserValue === "" || passwordValue === "") {
        showAlert("loginAlert", "Silakan isi nama user dan password terlebih dahulu.", "warning");
        return;
      }

      try {
        const response = await fetch(LOGIN_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nama_user: namaUserValue,
            password: passwordValue
          })
        });

        const result = await response.json();

        // Percabangan if untuk mengecek hasil login dari database pt_dinstop
        if (result.success) {
          localStorage.setItem(
            "dinstop_session",
            JSON.stringify({
              id_user: result.user.id_user,
              nama_user: result.user.nama_user,
              loggedInAt: new Date().toISOString()
            })
          );

          showAlert("loginAlert", result.message, "success");

          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 800);
        } else {
          showAlert("loginAlert", result.message, "danger");
        }
      } catch (error) {
        showAlert(
          "loginAlert",
          "Gagal terhubung ke server Laragon. Pastikan Apache & MySQL aktif.",
          "danger"
        );
      }
    });
  }

  // Logika Halaman Registrasi -> kembali ke login.html setelah berhasil
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const namaUserValue = document.getElementById("regUsername").value.trim();
      const passwordValue = document.getElementById("regPassword").value;
      const confirmPasswordValue = document.getElementById("regConfirmPassword").value;

      // Percabangan if untuk validasi form registrasi
      if (namaUserValue === "" || passwordValue === "" || confirmPasswordValue === "") {
        showAlert("registerAlert", "Semua kolom registrasi wajib diisi.", "warning");
        return;
      }

      if (passwordValue !== confirmPasswordValue) {
        showAlert("registerAlert", "Password dan konfirmasi password tidak sama.", "danger");
        return;
      }

      try {
        const response = await fetch(REGISTER_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nama_user: namaUserValue,
            password: passwordValue
          })
        });

        const result = await response.json();

        // Percabangan if untuk mengarahkan kembali ke halaman Login jika sukses
        if (result.success) {
          showAlert("registerAlert", result.message, "success");

          setTimeout(() => {
            window.location.href = "login.html";
          }, 900);
        } else {
          showAlert("registerAlert", result.message, "danger");
        }
      } catch (error) {
        showAlert(
          "registerAlert",
          "Gagal terhubung ke server Laragon. Pastikan Apache & MySQL aktif.",
          "danger"
        );
      }
    });
  }
});