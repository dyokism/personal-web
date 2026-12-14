export function initReveal(): void {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (targets.length) {
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
      );

      targets.forEach((el) => io.observe(el));

      // Safety net: ensure visible elements are never left hidden
      window.addEventListener('load', () => {
        window.setTimeout(() => {
          targets.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              el.classList.add('is-in');
            }
          });
        }, 1800);
      });
    }
  }

  // Respect prefers-reduced-motion for ambient factory production video
  const videos = document.querySelectorAll<HTMLVideoElement>('video[data-ambient-video]');
  if (!videos.length) return;

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncVideoMotion = () => {
    videos.forEach((video) => {
      if (mediaQuery.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        video.play().catch(() => {
          // Autoplay blocked by browser policy; poster frame stays visible
        });
      }
    });
  };

  syncVideoMotion();
  mediaQuery.addEventListener('change', syncVideoMotion);
}
