const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });
}

const revealItems = document.querySelectorAll('.assembly-story, .intro-main, .signal-diagram, .signal-node, .cap-row, .work-heading, .project-feature, .approach-layout, .approach-steps, .approach-rule, .contact-bottom, .statement-layout, .about-line-diagram, .metric, .principle-grid article, .values-list > div, .mission-card, .vision-card, .service-detail, .service-detail-main, .service-detail-graphic, .service-index a, .oem-strip, .oem-support, .industry-block, .industry-additional, .industry-bridge, .bridge-steps, .project-record, .project-filters, .project-motion-layout, .contact-layout, .location-grid, .location-card, .contact-final');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach((item) => {
    item.classList.add('reveal');
    observer.observe(item);
  });
}

const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const themeIcon = document.querySelector('.theme-icon');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const setTheme = (theme, persist = true) => {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  }
  if (themeLabel) themeLabel.textContent = dark ? 'Light' : 'Dark';
  if (themeIcon) themeIcon.textContent = dark ? '☼' : '◐';
  if (themeMeta) themeMeta.content = dark ? '#0b2028' : '#f1f0e9';
  if (persist) {
    try { localStorage.setItem('autodes-theme', dark ? 'dark' : 'light'); } catch (error) {}
  }
};
setTheme(document.documentElement.dataset.theme || 'light', false);
themeToggle?.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.querySelector('#site-search-panel');
const searchForm = document.querySelector('.site-search-form');
const searchInput = document.querySelector('#site-search-input');
const searchResults = document.querySelector('#site-search-results');
const searchClose = document.querySelector('.search-close');
const searchEntries = [
  { title: 'Home — AutoDES Nigeria', href: 'index.html', text: 'Industrial automation systems, process control, engineering, integration, OEM support and company information.' },
  { title: 'About AutoDES', href: 'about.html', text: 'Company identity, mission, vision, values, experience and approach to multi-vendor system automation.' },
  { title: 'Services', href: 'services.html', text: 'Automation systems, multi-vendor automation integration, design and engineering, commissioning, operation and maintenance, major OEM support.' },
  { title: 'Industries', href: 'industries.html', text: 'Oil and gas, refineries, manufacturing, power, food and beverage, pharmaceutical industrial automation.' },
  { title: 'Contact AutoDES', href: 'contact.html', text: 'Port Harcourt office, telephone +234-811-579-1080, email info@autodesng.com and project enquiry.' },
  { title: 'Client experience', href: 'index.html#oem-support', text: 'AutoDES reports 30+ clients. Individual client names are not published; the logo carousel shows major OEM support brands.' },
  { title: 'OEM support and logos', href: 'index.html#oem-support', text: 'Rockwell Automation, Allen-Bradley, Emerson, Siemens, GE Intelligent Platforms, HIMA, ICONICS, smar, SyTech, Wonderwave, Unitronics.' },
  { title: 'Upgrade of Wellhead Platform DCS/ESD/FGS Control Systems', href: 'projects.html#wellhead', text: 'Siemens PCS7 PLC modules, Allen-Bradley ControlLogix, PLC and HMI migration, functional tests and commissioning.' },
  { title: 'Repair of Power Plant Instrument Air Compressor Control System', href: 'projects.html#air-compressor', text: 'PLC troubleshooting, retrofit design, PLC logic modification, panel retrofit and pre-commissioning.' },
  { title: 'PLC5 to ControlLogix System Upgrade', href: 'projects.html#plc5-upgrade', text: 'Reverse engineering, detailed engineering, PLC and HMI application development, integrated tests and commissioning.' },
  { title: 'Integration of Auto Sampling Package', href: 'projects.html#auto-sampling', text: 'Flowstation DCS integration, Emerson DeltaV, ROC800, panel assembly and site commissioning.' },
  { title: 'Automated Process Control of Gaslift Manifold', href: 'projects.html#gaslift', text: 'Pilot phase gas-lift manifold, DCS and HMI application, logic development, testing and commissioning.' },
  { title: 'Programming and Integration of Metering System', href: 'projects.html#metering', text: 'Ultrasonic flow meters, process and safety instrumentation, OB3 gas line, PLC and HMI.' },
  { title: 'Hot-Cutover of Offshore Emergency Shutdown System', href: 'projects.html#esd-cutover', text: 'Offshore storage facility, ESD, Allen-Bradley PLC, loop and SIF classification, phased migration.' },
  { title: 'Revamp of Water Bath Heater Control System', href: 'projects.html#water-bath', text: 'Siemens PLC, control system troubleshooting, procurement and commissioning.' },
  { title: 'Power Generator Control System PLC Logic Reengineering', href: 'projects.html#generator', text: 'Generator control PLC logic, reverse engineering, logic development, testing and commissioning.' },
];
const escapeHTML = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const renderSearchResults = () => {
  if (!searchInput || !searchResults) return;
  const tokens = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) { searchResults.replaceChildren(); return; }
  const matches = searchEntries.filter((entry) => {
    const content = `${entry.title} ${entry.text}`.toLowerCase();
    return tokens.every((token) => content.includes(token));
  }).slice(0, 8);
  if (!matches.length) {
    searchResults.innerHTML = '<p class="search-empty">No published page or project matched that search. Try PLC, ESD, metering or automation.</p>';
    return;
  }
  searchResults.innerHTML = matches.map((entry) => `<a role="listitem" href="${entry.href}"><strong>${escapeHTML(entry.title)}</strong><span>${escapeHTML(entry.text)}</span></a>`).join('');
};
const closeSearch = () => {
  if (!searchPanel) return;
  searchPanel.hidden = true;
  searchToggle?.setAttribute('aria-expanded', 'false');
};
searchToggle?.addEventListener('click', () => {
  if (!searchPanel) return;
  const opening = searchPanel.hidden;
  searchPanel.hidden = !opening;
  searchToggle.setAttribute('aria-expanded', String(opening));
  if (opening) searchInput?.focus();
});
searchClose?.addEventListener('click', () => { closeSearch(); searchToggle?.focus(); });
searchForm?.addEventListener('submit', (event) => { event.preventDefault(); renderSearchResults(); });
searchInput?.addEventListener('input', renderSearchResults);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && searchPanel && !searchPanel.hidden) { closeSearch(); searchToggle?.focus(); }
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const slides = [...carousel.querySelectorAll('[data-slide]')];
  if (slides.length < 2) return;
  const counters = [...carousel.querySelectorAll('[data-current]')];
  const previous = carousel.querySelector('[data-prev]');
  const next = carousel.querySelector('[data-next]');
  const playButton = carousel.querySelector('[data-play]');
  let index = 0;
  let intervalId = null;
  let userPaused = reduceMotion;
  const update = (newIndex) => {
    index = (newIndex + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    counters.forEach((counter) => { counter.textContent = String(index + 1).padStart(2, '0'); });
  };
  const stopTimer = () => { if (intervalId) window.clearInterval(intervalId); intervalId = null; };
  const startTimer = () => {
    if (reduceMotion || userPaused || intervalId) return;
    intervalId = window.setInterval(() => update(index + 1), 5600);
  };
  previous?.addEventListener('click', () => update(index - 1));
  next?.addEventListener('click', () => update(index + 1));
  playButton?.addEventListener('click', () => {
    userPaused = !userPaused;
    playButton.setAttribute('aria-pressed', String(userPaused));
    playButton.setAttribute('aria-label', `${userPaused ? 'Resume' : 'Pause'} image sequence`);
    playButton.textContent = userPaused ? '▶' : 'Ⅱ';
    if (userPaused) stopTimer(); else startTimer();
  });
  if (playButton && reduceMotion) {
    playButton.disabled = true;
    playButton.setAttribute('aria-pressed', 'true');
    playButton.setAttribute('aria-label', 'Automatic image changes are disabled by your reduced motion preference');
  }
  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', startTimer);
  carousel.addEventListener('focusin', stopTimer);
  carousel.addEventListener('focusout', (event) => { if (!carousel.contains(event.relatedTarget)) startTimer(); });
  update(0);
  startTimer();
});

const logoMarquee = document.querySelector('.oem-marquee');
const logoMarqueeToggle = document.querySelector('[data-marquee-toggle]');
if (logoMarquee && logoMarqueeToggle) {
  let paused = reduceMotion;
  const updateMarquee = () => {
    logoMarquee.classList.toggle('is-paused', paused);
    logoMarqueeToggle.setAttribute('aria-pressed', String(paused));
    logoMarqueeToggle.innerHTML = `${paused ? 'Resume' : 'Pause'} logo movement <span aria-hidden="true">${paused ? '▶' : 'Ⅱ'}</span>`;
  };
  updateMarquee();
  logoMarqueeToggle.addEventListener('click', () => { paused = !paused; updateMarquee(); });
}

const projectFilters = document.querySelectorAll('.filter-button');
const projectRecords = document.querySelectorAll('.project-record[data-category]');
projectFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    projectFilters.forEach((candidate) => {
      const selected = candidate === button;
      candidate.classList.toggle('is-active', selected);
      candidate.setAttribute('aria-pressed', String(selected));
    });
    projectRecords.forEach((record) => {
      record.hidden = filter !== 'all' && record.dataset.category !== filter;
    });
  });
});

if (location.hash) {
  const record = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const detail = record?.querySelector('details');
  if (detail) detail.open = true;
}

const counters = document.querySelectorAll('[data-count]');
const countTo = (element) => {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || '';
  const duration = 1000;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    element.textContent = `${value.toLocaleString()}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
};

if ('IntersectionObserver' in window && counters.length && !reduceMotion) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countTo(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });
  counters.forEach((counter) => counterObserver.observe(counter));
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = new FormData(contactForm);
    const subject = `Project enquiry — ${values.get('name')}`;
    const body = [
      `Name: ${values.get('name')}`,
      `Company: ${values.get('company') || 'Not provided'}`,
      `Email: ${values.get('email')}`,
      `Phone: ${values.get('phone') || 'Not provided'}`,
      `Service of interest: ${values.get('service')}`,
      '',
      'Project message:',
      values.get('message'),
    ].join('\n');
    const status = document.querySelector('#form-status');
    status.textContent = 'Opening your email application with the enquiry draft. It will only be sent after you review and send it.';
    status.classList.add('is-ready');
    window.location.href = `mailto:info@autodesng.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

