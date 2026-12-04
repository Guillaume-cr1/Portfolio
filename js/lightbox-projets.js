(function () {
    const images = document.querySelectorAll('.capture-image img');
    if (!images.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'lightbox-projet';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Image agrandie');
    overlay.hidden = true;

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'lightbox-fermer';
    close.setAttribute('aria-label', 'Fermer');
    close.textContent = '×';

    const enlarged = document.createElement('img');
    enlarged.alt = '';
    overlay.appendChild(close);
    overlay.appendChild(enlarged);
    document.body.appendChild(overlay);

    let previousOverflow = '';
    function openImage(image) {
        enlarged.src = image.currentSrc || image.src;
        enlarged.alt = image.alt || 'Capture du projet agrandie';
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        overlay.hidden = false;
        close.focus();
    }
    function closeImage() {
        overlay.hidden = true;
        enlarged.removeAttribute('src');
        document.body.style.overflow = previousOverflow;
    }

    images.forEach(function (image) {
        image.style.cursor = 'zoom-in';
        image.addEventListener('click', function () { openImage(image); });
    });
    close.addEventListener('click', closeImage);
    overlay.addEventListener('click', function (event) {
        if (event.target === overlay) closeImage();
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !overlay.hidden) closeImage();
    });
})();