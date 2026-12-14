export function initAndroidTabs(): void {
  const switchers = document.querySelectorAll<HTMLElement>('[data-screen-switcher]');
  switchers.forEach((switcher) => {
    const buttons = switcher.querySelectorAll<HTMLButtonElement>('[data-screen-btn]');
    const img = switcher.querySelector<HTMLImageElement>('[data-screen-img]');
    const caption = switcher.querySelector<HTMLElement>('[data-screen-caption]');
    if (!buttons.length || !img) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.src;
        const alt = btn.dataset.alt;
        const cap = btn.dataset.caption;
        if (!src) return;

        buttons.forEach((other) => {
          const active = other === btn;
          other.setAttribute('aria-pressed', String(active));
          other.classList.toggle('is-active', active);
        });

        img.src = src;
        if (alt) img.alt = alt;
        if (caption && cap) caption.textContent = cap;
      });
    });
  });
}
