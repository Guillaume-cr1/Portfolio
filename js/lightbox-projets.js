(function () {
  function init() {
    const figures = [...document.querySelectorAll('.detail-projet .capture-image')];
    const items = figures.map(f => ({img:f.querySelector('img'), caption:f.querySelector('figcaption')?.textContent || ''})).filter(x => x.img);
    if (!items.length) return;
    const modal=document.createElement('div');
    modal.className='lightbox-projet'; modal.hidden=true;
    modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true'); modal.setAttribute('aria-label','Galerie des captures');
    modal.innerHTML='<header class="lightbox-entete"><div class="lightbox-identite"><i></i><span>Galerie du projet</span></div><div class="lightbox-actions"><span class="lightbox-compteur"></span><button class="lightbox-fermer" aria-label="Fermer">×</button></div></header><button class="lightbox-navigation lightbox-precedent" aria-label="Image précédente">‹</button><div class="lightbox-scene"><img class="lightbox-image" alt=""></div><button class="lightbox-navigation lightbox-suivant" aria-label="Image suivante">›</button><div class="lightbox-legende"></div><div class="lightbox-aide">Flèches du clavier pour naviguer · Échap pour fermer</div>';
    document.body.appendChild(modal);
    const big=modal.querySelector('.lightbox-image'), label=modal.querySelector('.lightbox-legende'), count=modal.querySelector('.lightbox-compteur');
    const close=modal.querySelector('.lightbox-fermer'), prev=modal.querySelector('.lightbox-precedent'), next=modal.querySelector('.lightbox-suivant');
    let index=0, oldOverflow='';
    function show(n) {
      index=(n+items.length)%items.length; const item=items[index];
      big.src=item.img.currentSrc||item.img.src; big.alt=item.img.alt||'Capture du projet agrandie';
      label.textContent=item.caption; count.textContent=String(index+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');
      prev.hidden=next.hidden=items.length<2;
    }
    function open(n) { show(n); oldOverflow=document.body.style.overflow; document.body.style.overflow='hidden'; modal.hidden=false; close.focus(); }
    function shut() { modal.hidden=true; big.removeAttribute('src'); document.body.style.overflow=oldOverflow; }
    items.forEach((item,n)=>{ item.img.style.cursor='zoom-in'; item.img.tabIndex=0; item.img.addEventListener('click',()=>open(n)); item.img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(n);}}); });
    close.addEventListener('click',shut); prev.addEventListener('click',()=>show(index-1)); next.addEventListener('click',()=>show(index+1));
    modal.addEventListener('click',e=>{if(e.target===modal)shut();});
    document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape')shut();if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();