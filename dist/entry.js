(() => {
  const root = document.documentElement;
  const cinema = document.getElementById('cinema');
  if (!root.classList.contains('film-entry') || !cinema) return;
  const video = cinema.querySelector('video');
  const pause = document.getElementById('pausefilm');
  const skip = document.getElementById('skipfilm');
  const track = cinema.querySelector('.film-track i');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let finished = false;
  let bufferTimer;
  let frame;
  let resumeWhenVisible = false;

  function enterSite(animate = true) {
    if (finished) return;
    finished = true;
    clearTimeout(bufferTimer);
    cancelAnimationFrame(frame);
    root.classList.remove('film-entry');
    video.pause();
    const release = () => {
      if (cinema.open) cinema.close();
      video.removeAttribute('src');
      video.load();
      document.getElementById('home-title')?.focus({preventScroll:true});
    };
    if (animate && !reducedMotion.matches && cinema.open && cinema.animate) {
      const dissolve = cinema.animate([{opacity:1},{opacity:0}],{duration:320,easing:'ease-out',fill:'forwards'});
      dissolve.finished.then(release, release);
    } else release();
    if (animate && !reducedMotion.matches) root.classList.add('hero-arrival');
    document.removeEventListener('visibilitychange', onVisibility);
  }

  function guardBuffer() {
    clearTimeout(bufferTimer);
    if (!finished && !document.hidden && !video.paused) {
      bufferTimer = setTimeout(enterSite, 3800);
    }
  }

  function play() {
    video.play().catch(() => {
      if (!finished && !document.hidden && !resumeWhenVisible && !pause.dataset.userPaused) enterSite();
    });
  }

  function onVisibility() {
    if (document.hidden) {
      resumeWhenVisible = !video.paused;
      clearTimeout(bufferTimer);
      if (resumeWhenVisible) video.pause();
    } else if (resumeWhenVisible) {
      resumeWhenVisible = false;
      play();
    }
  }

  function measureProgress() {
    if (finished || video.paused) return;
    if (Number.isFinite(video.duration)) track.style.transform = 'scaleX(' + video.currentTime / video.duration + ')';
    frame = requestAnimationFrame(measureProgress);
  }

  if (typeof cinema.showModal !== 'function') { enterSite(false); return; }
  cinema.showModal();
  const portrait = matchMedia('(orientation: portrait) and (max-width: 900px)').matches;
  video.poster = '/assets/' + (portrait ? 'film-portrait-poster.webp' : 'film-poster.webp');
  video.src = '/assets/' + (portrait ? 'film-portrait.mp4' : innerWidth <= 820 ? 'film-mobile.mp4' : 'film-desktop.mp4');
  video.muted = true;
  video.addEventListener('error', () => enterSite());
  video.addEventListener('ended', () => enterSite());
  video.addEventListener('waiting', guardBuffer);
  video.addEventListener('playing', () => {
    clearTimeout(bufferTimer);
    cancelAnimationFrame(frame);
    pause.textContent = 'Pause';
    measureProgress();
  });
  video.addEventListener('pause', () => {
    clearTimeout(bufferTimer);
    cancelAnimationFrame(frame);
    pause.textContent = 'Resume';
  });
  skip.addEventListener('click', () => enterSite());
  pause.addEventListener('click', () => {
    if (video.paused) { delete pause.dataset.userPaused; play(); }
    else { pause.dataset.userPaused = 'true'; video.pause(); }
  });
  cinema.addEventListener('cancel', event => { event.preventDefault(); enterSite(); });
  reducedMotion.addEventListener('change', event => { if (event.matches) enterSite(false); }, {once:true});
  window.addEventListener('pagehide', () => enterSite(false), {once:true});
  document.addEventListener('visibilitychange', onVisibility);
  if (document.hidden) resumeWhenVisible = true;
  else {
    bufferTimer = setTimeout(enterSite, 3800);
    play();
  }
})();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const story = new IntersectionObserver(entries => {
    for (const {isIntersecting, target} of entries) {
      if (isIntersecting) {
        target.classList.add('story-visible');
        story.unobserve(target);
      }
    }
  }, {threshold:0.16});
  document.querySelectorAll('.chalkquote,.provenance,.roles,.evidence-panel,.invitation').forEach(el=>story.observe(el));
}
