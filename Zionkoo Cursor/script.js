const themeToggleButton = document.querySelector("#themeToggle");
const rootElement = document.documentElement;
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  rootElement.setAttribute("data-theme", savedTheme);
  updateThemeButtonText(savedTheme);
}

if (themeToggleButton) {
  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    // 사용자가 고른 테마를 저장해 새로고침 후에도 유지합니다.
    rootElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeButtonText(nextTheme);
  });
}

function updateThemeButtonText(theme) {
  if (!themeToggleButton) {
    return;
  }

  themeToggleButton.textContent =
    theme === "dark" ? "라이트모드" : "다크모드";
}
