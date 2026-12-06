const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function readPath(source, path) {
  return path.split('.').reduce((value, key) => {
    if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) {
      throw new TypeError(`Missing content value: ${path}`);
    }
    return value[key];
  }, source);
}

function setContent(root, source) {
  if (root.matches('[data-content]')) {
    setText(root, source, root.dataset.content);
  }

  root.querySelectorAll('[data-content]').forEach((element) => {
    setText(element, source, element.dataset.content);
  });
}

function setText(element, source, path) {
  const value = readPath(source, path);
  if (element.hasAttribute('data-counter')) {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new TypeError(`Counter content must be a non-negative integer: ${path}`);
    }
    element.dataset.target = String(value);
    element.textContent = '0';
    return;
  }

  if (typeof value !== 'string' && typeof value !== 'number') {
    throw new TypeError(`Text content must be a string or number: ${path}`);
  }
  element.textContent = String(value);
}

function renderRepeats(content) {
  document.querySelectorAll('[data-repeat]').forEach((list) => {
    const items = readPath(content, list.dataset.repeat);
    const template = list.firstElementChild;
    if (!Array.isArray(items) || !template) {
      throw new TypeError(`Repeated content must be an array with a template: ${list.dataset.repeat}`);
    }

    const rendered = items.map((item) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new TypeError(`Repeated content items must be objects: ${list.dataset.repeat}`);
      }
      const clone = template.cloneNode(true);
      setContent(clone, item);
      return clone;
    });
    list.replaceChildren(...rendered);
  });
}

function renderPageContent(content) {
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    throw new TypeError('Page content must be an object.');
  }

  renderRepeats(content);
  document.querySelectorAll('[data-content]').forEach((element) => {
    if (!element.closest('[data-repeat]')) {
      setText(element, content, element.dataset.content);
    }
  });
}

function setupMenu() {
  const button = document.querySelector('#menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  const mobileViewport = window.matchMedia('(max-width: 767px)');

  function setOpen(open, restoreFocus = false) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
    if (!open && restoreFocus) button.focus();
  }

  button.addEventListener('click', () => {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (mobileViewport.matches && event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });
}

function setupSlider() {
  const slider = document.querySelector('[data-slider]');
  const viewport = slider.querySelector('[data-slider-viewport]');
  const slides = [...slider.querySelectorAll('[data-slide]')];
  const previous = slider.querySelector('[data-slider-prev]');
  const next = slider.querySelector('[data-slider-next]');
  const dots = slider.querySelector('[data-slider-dots]');
  const status = slider.querySelector('[data-slider-status]');
  const announcement = slider.querySelector('[data-slider-announcement]');
  let activeIndex = 0;
  let pointerStart = null;

  if (slides.length === 0) {
    throw new TypeError('The perspective slider needs at least one slide.');
  }

  slides.forEach((slide, index) => {
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${slides.length}`);

    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show perspective ${index + 1}`);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
  });

  const dotButtons = [...dots.querySelectorAll('button')];

  function showSlide(index, announce = false) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
    });
    dotButtons.forEach((dot, dotIndex) => {
      dot.setAttribute('aria-current', String(dotIndex === activeIndex));
    });
    status.textContent = `${activeIndex + 1} of ${slides.length}`;
    if (announce) announcement.textContent = `Perspective ${activeIndex + 1} of ${slides.length}`;
  }

  previous.addEventListener('click', () => showSlide(activeIndex - 1, true));
  next.addEventListener('click', () => showSlide(activeIndex + 1, true));

  slider.addEventListener('keydown', (event) => {
    if (event.target !== slider) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeIndex + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeIndex - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      showSlide(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      showSlide(slides.length - 1, true);
    }
  });

  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart = { x: event.clientX, id: event.pointerId };
    viewport.setPointerCapture(event.pointerId);
  });

  viewport.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const distance = event.clientX - pointerStart.x;
    pointerStart = null;
    if (Math.abs(distance) < 48) return;
    showSlide(activeIndex + (distance < 0 ? 1 : -1), true);
  });

  viewport.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  showSlide(0);
}

function setupCounters() {
  const counters = [...document.querySelectorAll('[data-counter]')];
  if (counters.length === 0) return;

  const reveal = (counter) => {
    const target = Number(counter.dataset.target);
    if (reducedMotion.matches) {
      counter.textContent = String(target);
      return;
    }

    const started = performance.now();
    const duration = 850;

    function tick(now) {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - ((1 - progress) ** 4);
      counter.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      reveal(entry.target);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => observer.observe(counter));
}

async function loadPageContent() {
  try {
    const response = await fetch('./content.json', { credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Content request failed with status ${response.status}.`);
    const content = await response.json();
    renderPageContent(content);
    setupSlider();
    setupCounters();
  } catch (error) {
    document.querySelector('#content-error').hidden = false;
    console.error('Unable to render starter content.', error);
  }
}

setupMenu();
loadPageContent();
