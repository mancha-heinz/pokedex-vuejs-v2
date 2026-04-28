import { ref, onMounted } from "vue";

const theme = ref("light");

export function useTheme() {
  const applyTheme = (value) => {
    theme.value = value;
    document.documentElement.setAttribute("data-bs-theme", value);
    localStorage.setItem("theme", value);
  };

  const toggleTheme = () => {
    applyTheme(theme.value === "dark" ? "light" : "dark");
  };

  const initTheme = () => {
    const saved = localStorage.getItem("theme");

    if (saved) {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      applyTheme(prefersDark ? "dark" : "light");
    }
  };

  onMounted(initTheme);

  return {
    initTheme,
    theme,
    toggleTheme,
  };
}
