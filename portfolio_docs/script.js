// Year
document.getElementById('year').textContent = new Date().getFullYear();
// Theme toggle
const btn = document.getElementById('themeToggle');
function updateIcon(){
  const t = document.documentElement.dataset.theme;
  btn.textContent = t === 'dark' ? '🌙' : '☀️';
}
btn.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch(e){}
  updateIcon();
});
updateIcon();
