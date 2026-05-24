/* =============================================================================
   Stars — animated twinkling star field on canvas
   ============================================================================= */

(function () {
  const canvas = document.getElementById('stars');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let animId;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function buildStars() {
    stars = [];
    // ~1 star per 7000px² of viewport
    const count = Math.max(60, Math.floor((canvas.width * canvas.height) / 7000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x:           Math.random() * canvas.width,
        y:           Math.random() * canvas.height,
        r:           Math.random() * 1.1 + 0.2,
        baseOpacity: Math.random() * 0.45 + 0.15,
        // radians per millisecond — gives 4–14 s twinkle cycles
        speed:       0.00045 + Math.random() * 0.0009,
        phase:       Math.random() * Math.PI * 2,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      const opacity = s.baseOpacity + 0.28 * Math.sin(s.speed * t + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, opacity)})`;
      ctx.fill();
    }
    animId = requestAnimationFrame(draw);
  }

  resize();
  buildStars();
  animId = requestAnimationFrame(draw);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(animId);
      resize();
      buildStars();
      animId = requestAnimationFrame(draw);
    }, 150);
  });
})();


/* =============================================================================
   Mobile nav toggle
   ============================================================================= */

(function () {
  const toggle   = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close when any nav link is clicked
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* =============================================================================
   Email obfuscation — assembled at runtime, never in source as a plain string
   ============================================================================= */

(function () {
  const link = document.getElementById('email-link');
  if (!link) return;
  const u = 'intech.ketan';
  const d = 'gmail' + '.com';
  link.href = 'mailto:' + u + '@' + d;
})();


/* =============================================================================
   Active nav link — highlight section in view
   ============================================================================= */

(function () {
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navAnchors.length) return;

  const setActive = id => {
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(s => observer.observe(s));
})();
