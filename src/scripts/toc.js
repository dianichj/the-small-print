// Highlights the table-of-contents entry for the section being read.
// First-party, no dependencies, nothing stored or sent anywhere.
const links = [...document.querySelectorAll('.toc a[href^="#"]')];
if (links.length && 'IntersectionObserver' in window) {
  const byId = new Map(links.map(a => [decodeURIComponent(a.getAttribute('href').slice(1)), a]));
  const targets = [...byId.keys()].map(id => document.getElementById(id)).filter(Boolean);
  let current = null;
  const setActive = (id) => {
    if (id === current) return;
    current = id;
    links.forEach(a => a.classList.toggle('active', byId.get(id) === a));
  };
  const io = new IntersectionObserver((entries) => {
    // Pick the last heading that has scrolled past the top third of the viewport.
    const passed = targets.filter(t => t.getBoundingClientRect().top < window.innerHeight * 0.33);
    if (passed.length) setActive(passed[passed.length - 1].id);
    else setActive(targets[0].id);
  }, { rootMargin: '0px 0px -60% 0px', threshold: [0, 1] });
  targets.forEach(t => io.observe(t));
  window.addEventListener('scroll', () => {
    const passed = targets.filter(t => t.getBoundingClientRect().top < window.innerHeight * 0.33);
    setActive(passed.length ? passed[passed.length - 1].id : targets[0].id);
  }, { passive: true });
}
