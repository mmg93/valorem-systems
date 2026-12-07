/* Runs before first paint: marks JS availability and applies the saved theme (default: dark). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var theme = null;
  try {
    theme = window.localStorage.getItem('vs-theme');
  } catch {
    /* storage unavailable: keep the default */
  }
  root.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
})();
