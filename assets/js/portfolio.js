const theme = document.getElementById('theme');
function displayTheme() {
  const dark = document.documentElement.dataset.bsTheme === 'dark';
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
}
displayTheme();
theme.onclick = () => {
  const next = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.bsTheme = next;
  displayTheme();
  try { localStorage.setItem('theme', next); } catch {}
};
const study = document.getElementById('case-study');
if (location.hash === '#case-study') study.open = true;
document.getElementById('work-link').onclick = () => { study.open = true; };
document.getElementById('copy-email').onclick = async () => {
  const address = document.querySelector('.channels a[href^="mailto:"]').href.slice(7);
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(address);
    status.textContent = 'Email copied';
  } catch {
    status.textContent = address;
  }
};
const menu = document.getElementById("navMenu");
matchMedia("(min-width: 992px)").addEventListener("change", () => {
  bootstrap.Collapse.getInstance(menu)?.hide();
});
menu.addEventListener("click", event => {
  if (event.target.closest("a") && menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu, {toggle: false}).hide();
  }
});
