(function () {
  function init() {
    const images = [...document.querySelectorAll('.detail-projet .capture-image img')];
    if (!images.length) return;
    const popup = document.createElement('div');
    popup.className = 'lightbox-projet';
    popup.hidden = true;
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-label', 'Aperçu de l’image');
    popup.innerHTML = '<div class="popup-image-contenu"><button class="lightbox-fermer" type="button" aria-label="Fermer">×</button><img class="lightbox-image" alt=""><p class="popup-image-legende"></p></div>';
    document.body.appendChild(popup);
    const enlarged = popup.querySelector('.lightbox-image');
    const caption = popup.querySelector('.popup-image-legende');
    const close = popup.querySelector('.lightbox-fermer');
    let oldOverflow = '';

    function open(image) {
      enlarged.src = image.currentSrc || image.src;
      enlarged.alt = image.alt || 'Capture du projet agrandie';
      const figcaption = image.closest('figure')?.querySelector('figcaption');
      caption.textContent = figcaption ? figcaption.textContent : '';
      oldOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      popup.hidden = false;
      close.focus();
    }
    function shut() {
      popup.hidden = true;
      enlarged.removeAttribute('src');
      document.body.style.overflow = oldOverflow;
    }
    images.forEach(image => {
      image.style.cursor = 'zoom-in';
      image.addEventListener('click', () => open(image));
      image.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open(image);
        }
      });
      image.tabIndex = 0;
    });
    close.addEventListener('click', shut);
    popup.addEventListener('click', event => {
      if (event.target === popup) shut();
    });
    document.addEventListener('keydown', event => {
      if (!popup.hidden && event.key === 'Escape') shut();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();