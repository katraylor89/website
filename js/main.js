// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Scrolling reviews: copy the list once so the loop has no gap.
// Speed scales with how many reviews there are (about 6s per review).
const track = document.querySelector('.reviews-track');
if (track && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const items = [...track.children];
  items.forEach(li => {
    const copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
  });
  track.style.setProperty('--scroll-time', items.length * 6 + 's');
}

// Footer year (copyright line)
document.getElementById('year').textContent = new Date().getFullYear();
