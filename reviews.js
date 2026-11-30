/* =========================================================
   reviews.js: animated review cards on the homepage.
   - Swipe or scroll sideways (phones, trackpads)
   - Click the arrows, the dots, or a card
   - Left/right arrow keys when the cards are focused
   - Moves on by itself every few seconds, and pauses
     while you hover, touch or use the keyboard on it
   ========================================================= */
(function () {
  var AUTOPLAY_MS = 5000; // time between automatic moves; set to 0 to turn off

  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('[data-track]');
    var dotsBox = carousel.querySelector('[data-dots]');
    var prevBtn = carousel.querySelector('[data-prev]');
    var nextBtn = carousel.querySelector('[data-next]');
    var cards = Array.prototype.slice.call(track.children);
    if (!cards.length) return;

    var current = 0;
    var pending = null; // card we asked to show (so scrolling doesn't override it)
    var timer = null;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // One dot per card
    var dots = cards.map(function (card, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show review ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); });
      dotsBox.appendChild(dot);
      return dot;
    });

    function atEnd()   { return track.scrollLeft >= track.scrollWidth - track.clientWidth - 2; }
    function atStart() { return track.scrollLeft <= 2; }

    function goTo(i) {
      i = Math.max(0, Math.min(i, cards.length - 1));
      var max = track.scrollWidth - track.clientWidth;
      var left = cards[i].offsetLeft - cards[0].offsetLeft;
      pending = i;
      track.scrollTo({ left: Math.min(left, max), behavior: reduceMotion ? 'auto' : 'smooth' });
      setActive(i);
    }

    // Arrows wrap around: past the last card goes back to the first
    function next() { goTo(atEnd() ? 0 : current + 1); }
    function prev() { goTo(atStart() && current === 0 ? cards.length - 1 : current - 1); }

    function setActive(i) {
      current = i;
      cards.forEach(function (c, n) { c.classList.toggle('is-active', n === i); });
      dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
    }

    // Work out which card is first in view after any kind of scrolling
    var scrollWait;
    track.addEventListener('scroll', function () {
      clearTimeout(scrollWait);
      scrollWait = setTimeout(function () {
        if (pending !== null) { pending = null; return; }
        var start = track.scrollLeft + cards[0].offsetLeft;
        var best = 0, bestDist = Infinity;
        cards.forEach(function (c, n) {
          var d = Math.abs(c.offsetLeft - start);
          if (d < bestDist) { bestDist = d; best = n; }
        });
        // At the very end, highlight the last card
        if (atEnd()) best = cards.length - 1;
        setActive(best);
      }, 80);
    });

    // Fade/scale cards in as they come into view
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          e.target.classList.toggle('is-visible', e.intersectionRatio > 0.6);
        });
      }, { root: track, threshold: [0, 0.6, 1] });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add('is-visible'); });
    }

    // Click a card to bring it to the front
    cards.forEach(function (card, i) {
      card.addEventListener('click', function () { goTo(i); });
    });

    prevBtn && prevBtn.addEventListener('click', prev);
    nextBtn && nextBtn.addEventListener('click', next);

    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); prev(); }
    });

    // Autoplay, paused while someone is interacting
    function start() {
      if (!AUTOPLAY_MS || reduceMotion || timer) return;
      timer = setInterval(next, AUTOPLAY_MS);
    }
    function stop() { clearInterval(timer); timer = null; }

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', start);
    track.addEventListener('touchstart', stop, { passive: true });
    document.addEventListener('visibilitychange', function () {
      document.hidden ? stop() : start();
    });

    setActive(0);
    start();
  });
})();
