(() => {
  'use strict';
  // The links remain ordinary image links if JavaScript or dialog support is unavailable.
  const dialog = document.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const image = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');
    const close = dialog.querySelector('button');
    let previousFocus;
    document.querySelectorAll('.image-link').forEach(link => {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        previousFocus = link;
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent.trim() || image.alt;
        dialog.showModal();
        close.focus();
      });
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => previousFocus?.focus());
  }
  const links = [...document.querySelectorAll('.case-index a')];
  if (links.length && 'IntersectionObserver' in window) {
    const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
    const update = () => {
      const active = sections.filter(section => section.getBoundingClientRect().top <= 145).at(-1) || sections[0];
      links.forEach(link => {
        if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    let scheduled = false;
    window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(() => { update(); scheduled = false; }); } }, {passive:true});
    update();
  }
})();
