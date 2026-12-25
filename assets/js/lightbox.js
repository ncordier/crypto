/* Lightbox : cliquer sur une image du contenu l'affiche en taille réelle.
   Un second clic, Échap ou le bouton Fermer referme l'image. */
(function () {
  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Image agrandie');
  overlay.setAttribute('aria-hidden', 'true');

  var img = document.createElement('img');
  img.alt = '';
  overlay.appendChild(img);

  var closeBtn = document.createElement('button');
  closeBtn.className = 'lightbox-close';
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Fermer');
  closeBtn.textContent = '×';
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  var lastFocused = null;
  var previousOverflow = '';

  function isOpen() {
    return overlay.classList.contains('open');
  }

  function open(src, alt, trigger) {
    lastFocused = trigger || document.activeElement;
    previousOverflow = document.body.style.overflow;
    img.src = src;
    img.alt = alt || '';
    overlay.setAttribute('aria-label', alt ? 'Image agrandie : ' + alt : 'Image agrandie');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    if (!isOpen()) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    img.removeAttribute('src');
    document.body.style.overflow = previousOverflow;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay || e.target === img) close();
  });

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (isOpen() || !t || !t.tagName || t.tagName !== 'IMG' || !t.closest('main')) return;
    var link = t.closest('a');
    if (link) e.preventDefault();
    open(t.currentSrc || t.src, t.alt, t);
  });

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus();
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('main img'), function (image) {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', 'Agrandir ' + (image.alt || 'l’image'));
    image.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open(image.currentSrc || image.src, image.alt, image);
    });
  });
})();
