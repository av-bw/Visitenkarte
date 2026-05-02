/* ============================================
   Visitenkarte – Alexander Weiß
   Scroll-Animationen & Interaktionen
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Scroll-Reveal mit IntersectionObserver --- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    /* Fallback: alles sofort sichtbar */
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* --- Timeline-Items gestaffelt einblenden --- */
  const timelineItems = document.querySelectorAll('.tl-item');

  if ('IntersectionObserver' in window) {
    const tlObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = `fadeLeft .6s ease ${entry.target.dataset.delay || '0s'} forwards`;
          tlObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    timelineItems.forEach((item, i) => {
      item.style.opacity = '0';
      item.dataset.delay = `${i * 0.12}s`;
      tlObserver.observe(item);
    });
  }

  /* --- Scroll-Indikator ausblenden beim Scrollen --- */
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    let hidden = false;
    window.addEventListener('scroll', () => {
      if (!hidden && window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.transition = 'opacity .4s ease';
        hidden = true;
      }
    }, { passive: true });
  }

});
