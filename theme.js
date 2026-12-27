/* DLaMAchic-k shared theme controller */
(() => {
  const STORAGE_KEY = "dlamachic-k-theme";
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function readSavedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (_) { return null; }
  }

  function currentTheme() {
    return root.dataset.theme || (media && media.matches ? "dark" : "light");
  }

  function updateMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#171d2a" : "#f4efe9");
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    updateMeta(theme);
    const button = document.querySelector(".theme-toggle");
    if (button) updateButton(button, theme);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
    }
  }

  function updateButton(button, theme) {
    const dark = theme === "dark";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", dark ? "ダークモードが有効です。ライトモードに切り替える" : "ライトモードが有効です。ダークモードに切り替える");
    button.title = dark ? "ライトモードに切り替え" : "ダークモードに切り替え";
    button.innerHTML = dark
      ? '<span class="theme-icon" aria-hidden="true">☀</span><span>ライト</span>'
      : '<span class="theme-icon" aria-hidden="true">☾</span><span>ダーク</span>';
  }

  const saved = readSavedTheme();
  applyTheme(saved || (media && media.matches ? "dark" : "light"), false);

  function mountButton() {
    if (document.querySelector(".theme-toggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
    const header = document.querySelector(".site-header, body > header");
    (header || document.body).appendChild(button);
    updateButton(button, currentTheme());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountButton, { once: true });
  } else {
    mountButton();
  }

  /* Follow OS changes only while the visitor has not chosen a preference. */
  if (media) {
    const onSystemChange = event => {
      if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light", false);
    };
    if (media.addEventListener) media.addEventListener("change", onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }
})();
