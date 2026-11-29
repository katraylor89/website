(function () {
  var wrap = document.getElementById('menuWrap');
  var toggle = document.getElementById('menuToggle');
  if (!wrap || !toggle) return; // page has no menu, so do nothing

  function closeMenu() {
    wrap.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  // Tap to open/close on phones and tablets
  toggle.addEventListener('click', function () {
    var isOpen = wrap.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close when tapping anywhere outside the menu
  document.addEventListener('click', function (e) {
    if (!wrap.contains(e.target)) closeMenu();
  });

  // Close with the Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(); toggle.blur(); }
  });

  // Highlight the link for the page you're on
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.side-menu a').forEach(function (link) {
    if (link.getAttribute('href') === here) {
      link.setAttribute('aria-current', 'page');
    }
  });
})();
