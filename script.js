(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const fsBtn   = document.getElementById('fs');

  let idx = 0;
  let step = 1;

  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dotnav';
    d.addEventListener('click', () => { idx = i; step = 1; render(); });
    dotsWrap.appendChild(d);
  });

  function stepsFor(i){
    return parseInt(slides[i].dataset.steps || '1', 10);
  }

  function applyStep(i, s){
    const slide = slides[i];
    const stepEls = slide.querySelectorAll('.step');
    if (!stepEls.length) return;
    stepEls.forEach(el => {
      const k = parseInt(el.dataset.step || '1', 10);
      el.classList.toggle('visible', k <= s);
    });
  }

  function render(){
    slides.forEach((sl, i) => sl.classList.toggle('active', i === idx));
    Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle('active', i === idx));
    applyStep(idx, step);
  }

  function next(){
    const max = stepsFor(idx);
    if (step < max){ step += 1; render(); return; }
    if (idx < slides.length - 1){ idx += 1; step = 1; render(); }
  }

  function prev(){
    if (step > 1){ step -= 1; render(); return; }
    if (idx > 0){ idx -= 1; step = stepsFor(idx); render(); }
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'Enter'){ e.preventDefault(); next(); }
    if (k === 'ArrowLeft'){ e.preventDefault(); prev(); }
    if (k === 'Home'){ e.preventDefault(); idx = 0; step = 1; render(); }
    if (k === 'End'){ e.preventDefault(); idx = slides.length - 1; step = 1; render(); }
    if (k.toLowerCase() === 'f'){ e.preventDefault(); toggleFullscreen(); }
  });

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  function toggleFullscreen(){
    if (!document.fullscreenElement){ document.documentElement.requestFullscreen?.(); }
    else { document.exitFullscreen?.(); }
  }
  fsBtn.addEventListener('click', toggleFullscreen);

  render();
})();
