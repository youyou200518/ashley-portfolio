
(() => {
  const languages = document.querySelector('.languages');
  const closeIfOutside = event => {
    if (languages.open && !languages.contains(event.target)) languages.open = false;
  };
  document.addEventListener('click', closeIfOutside);
  document.addEventListener('focusin', closeIfOutside);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && languages.open) {
      languages.open = false;
      languages.querySelector('summary').focus();
    }
  });
  window.addEventListener('pageshow', () => { languages.open = false; });

  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveSection = (sectionId) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let scheduled = false;
  const updateActiveSection = () => {
    const headerHeight =
      document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    const readingLine = window.scrollY + headerHeight + window.innerHeight * 0.28;
    let activeSection = null;

    sections.forEach((section) => {
      if (section.offsetTop <= readingLine) activeSection = section;
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      activeSection = sections[sections.length - 1];
    }

    if (activeSection) {
      setActiveSection(activeSection.id);
    } else {
      navLinks.forEach((link) => {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      });
    }
    // Keep the current section when visitors switch languages.
    const anchor = activeSection ? '#' + activeSection.id : '';
    document.querySelectorAll('.languages a').forEach(link => {
      if (link.hash !== anchor) link.hash = anchor;
    });
    scheduled = false;
  };

  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateActiveSection);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  updateActiveSection();
})();
