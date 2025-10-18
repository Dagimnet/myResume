// ===============================
// THEME TOGGLE LOGIC
// ===============================
const toggleBtn = document.getElementById('themeToggle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');

  if (currentTheme === 'dark') {
    body.removeAttribute('data-theme');
    toggleBtn.textContent = '🌙';
  } else {
    body.setAttribute('data-theme', 'dark');
    toggleBtn.textContent = '☀️';
  }
});
