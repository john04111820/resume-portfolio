// CSS 已負責平滑捲動；這裡為純前端作品保留輕量互動提示。
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
});


// Sprinkle a few small flakes when the pointer enters an interactive control.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (finePointer && motionAllowed) {
  document.addEventListener('pointerover', (event) => {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest('a[href], button, input, select, textarea, summary, [role="button"], [tabindex]:not([tabindex="-1"])');
    if (!control || (event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) return;

    for (let index = 0; index < 3; index += 1) {
      const flake = document.createElement('span');
      flake.className = 'snowflake-particle';
      flake.setAttribute('aria-hidden', 'true');
      flake.textContent = '❄';
      flake.style.left = `${event.clientX + (Math.random() - 0.5) * 24}px`;
      flake.style.top = `${event.clientY - 3}px`;
      flake.style.setProperty('--snow-drift', `${(Math.random() - 0.5) * 24}px`);
      flake.style.animationDelay = `${index * 70}ms`;
      document.body.append(flake);
      flake.addEventListener('animationend', () => flake.remove(), { once: true });
    }
  });
}
