/* Lightbox : cliquer sur une image du contenu l'affiche en taille réelle.
   Un second clic (ou Échap) referme l'image. */
(function () {
  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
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

  function open(src, alt) {
    img.src = src;
    img.alt = alt || '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    img.src = '';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.tagName) return;
    if (overlay.classList.contains('open')) {
      if (t === overlay || t === img || t === closeBtn) close();
      return;
    }
    if (t.tagName === 'IMG' && t.closest('main')) {
      var link = t.closest('a');
      if (link) e.preventDefault();
      open(t.currentSrc || t.src, t.alt);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
