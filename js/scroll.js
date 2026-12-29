const LOADED_AT = 420;

const root = document.documentElement;
const reveals = document.querySelectorAll('.reveal');

function updateLoading() {
  const p = Math.min(1, Math.max(0, window.scrollY / LOADED_AT));
  root.style.setProperty('--progress', p.toFixed(3));
  root.classList.toggle('is-loaded', p === 1);
}

const watcher = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    e.target.classList.add('is-shown', 'is-opening');
    watcher.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -22% 0px' });

reveals.forEach((el) => watcher.observe(el));
window.addEventListener('scroll', updateLoading, { passive: true });
updateLoading();
