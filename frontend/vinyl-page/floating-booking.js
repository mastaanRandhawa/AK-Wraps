(() => {
  const booking = document.getElementById('floating-booking');
  let timer;
  let dismissed = false;
  const restart = () => {
    window.clearTimeout(timer);
    booking.hidden = true;
    if (!dismissed && !document.hidden) {
      timer = window.setTimeout(() => { if (window.matchMedia('(max-width:560px)').matches && document.querySelector('.hero').getBoundingClientRect().bottom > 0) return; booking.hidden = false; }, 3500);
    }
  };
  const dismiss = () => {
    dismissed = true;
    window.clearTimeout(timer);
    booking.hidden = true;
  };
  ['scroll', 'wheel', 'pointerdown', 'touchmove', 'keydown', 'input'].forEach(event => {
    window.addEventListener(event, e => {
      if (booking.contains(e.target)) return;
      restart();
    }, { passive: true });
  });
  document.addEventListener('visibilitychange', restart);
  booking.querySelector('button').addEventListener('click', dismiss);
  booking.querySelector('a').addEventListener('click', dismiss);
  restart();
})();

