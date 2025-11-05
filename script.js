// Efek interaktif dan tema dinamis
document.addEventListener("DOMContentLoaded", function () {
  console.log("Selamat datang di OpalStore!");

  // Buat tombol ganti tema
  const themeButton = document.createElement("button");
  themeButton.textContent = "🌙 Dark Mode";
  themeButton.className = "theme-btn";
  document.body.appendChild(themeButton);

  let darkMode = true;

  themeButton.addEventListener("click", () => {
    darkMode = !darkMode;
    if (darkMode) {
      document.body.style.background = "linear-gradient(135deg, #232526, #414345)";
      document.body.style.color = "white";
      themeButton.textContent = "🌙 Dark Mode";
    } else {
      document.body.style.background = "linear-gradient(135deg, #e0eafc, #cfdef3)";
      document.body.style.color = "black";
      themeButton.textContent = "☀️ Light Mode";
    }
  });
});
