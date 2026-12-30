// 綠碧農場：蜂場照片橫向滑動與蜂蜜知識收合
(function () {
  'use strict';
  const gallery = document.getElementById('gallery');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  if (gallery && prev && next) {
    function sync() {
      prev.disabled = gallery.scrollLeft < 2;
      next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
    }
    function slide(direction) {
      const item = gallery.querySelector('.gallery-item');
      if (!item) return;
      const gap = parseFloat(getComputedStyle(gallery).gap) || 0;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gallery.scrollBy({ left: direction * (item.getBoundingClientRect().width + gap), behavior: reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', () => slide(-1));
    next.addEventListener('click', () => slide(1));
    gallery.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }
  const details = [...document.querySelectorAll('.faq-detail')];
  details.forEach(detail => detail.addEventListener('toggle', () => {
    if (detail.open) details.forEach(other => {
      if (other !== detail && other.open) other.open = false;
    });
  }));
})();
