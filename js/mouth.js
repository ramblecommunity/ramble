// First-pass mouth animation: the jaws chomp once on load, and again on hover/tap.
(function () {
  const mouth = document.getElementById('mouth');
  if (!mouth) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  function chomp() {
    mouth.classList.remove('chomp');
    void mouth.offsetWidth; // restart animation
    mouth.classList.add('chomp');
  }
  mouth.addEventListener('animationend', e => {
    if (e.target.classList.contains('layer-top')) mouth.classList.remove('chomp');
  });

  // Wait until the layer images are ready so the chomp isn't half-loaded.
  const imgs = [...mouth.querySelectorAll('img')];
  Promise.all(imgs.map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve()))
    .then(() => setTimeout(chomp, 200));

  mouth.addEventListener('pointerenter', chomp);
  mouth.addEventListener('click', chomp);
})();
