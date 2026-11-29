// Homepage sphere and motion settings
const motionButton = document.querySelector('.motion-control');
const heroArt = document.querySelector('.hero-art');
const sphereStage = document.querySelector('.sphere-stage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function resetSphere() {
  if (!sphereStage) return;
  sphereStage.style.removeProperty('--mouse-x');
  sphereStage.style.removeProperty('--mouse-y');
}

if (motionButton && heroArt && sphereStage) {
  document.body.classList.add('motion-ready');
  motionButton.hidden = false;

  motionButton.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.textContent = paused ? 'Resume motion' : 'Pause motion';
    resetSphere();
  });

  // Move the sphere slightly toward the pointer without interrupting its spin.
  heroArt.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches ||
        document.body.classList.contains('motion-paused')) return;

    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    sphereStage.style.setProperty('--mouse-x', `${x * 28}px`);
    sphereStage.style.setProperty('--mouse-y', `${y * 28}px`);
  });

  heroArt.addEventListener('pointerleave', resetSphere);
  document.addEventListener('pointermove', event => {
    if (!heroArt.contains(event.target)) resetSphere();
  });
  window.addEventListener('blur', resetSphere);
  reducedMotion.addEventListener('change', resetSphere);
}

// Open a larger version of a case study image.
const lightbox = document.getElementById('lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  const image = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const closeButton = lightbox.querySelector('button');
  let lastLink;

  document.querySelectorAll('.image-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastLink = link;
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      const figureCaption = link.closest('figure')?.querySelector('figcaption');
      caption.textContent = figureCaption ? figureCaption.textContent.trim() : image.alt;
      lightbox.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => lastLink?.focus());
}

// Highlight the current chapter in the case study navigation.
const chapterLinks = [...document.querySelectorAll('.case-index a')];

if (chapterLinks.length) {
  const chapters = chapterLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
  let scrollQueued = false;

  function updateChapter() {
    let current = chapters[0];
    for (const chapter of chapters) {
      if (chapter.getBoundingClientRect().top <= 145) current = chapter;
    }
    if (!current) return;

    chapterLinks.forEach(link => {
      if (link.hash === '#' + current.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      updateChapter();
      scrollQueued = false;
    });
  }, { passive: true });

  updateChapter();
}
