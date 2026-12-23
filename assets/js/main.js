(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');

  if (!toggle || !nav) return;

  const closeNav = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  const openNav = () => {
    toggle.setAttribute('aria-expanded', 'true');
    nav.classList.add('is-open');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close menu when a nav link is clicked (useful on mobile).
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link) closeNav();
  });

  // Close on Escape.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeNav();
      toggle.focus();
    }
  });

  // Close when clicking outside the header/nav area.
  document.addEventListener('click', (event) => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) return;
    if (event.target.closest('.nav-wrap')) return;
    closeNav();
  });

  // Reset state when resizing to desktop layout.
  const desktopQuery = window.matchMedia('(min-width: 960px)');
  const handleBreakpoint = (e) => {
    if (e.matches) closeNav();
  };
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', handleBreakpoint);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(handleBreakpoint);
  }
})();
