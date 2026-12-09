const contents = document.querySelector('.contents');
const summary = contents.querySelector('summary');
let closeTimer;

contents.addEventListener('pointerenter', ({ pointerType }) => {
  clearTimeout(closeTimer);
  if (pointerType === 'mouse') contents.open = true;
});

contents.addEventListener('pointerleave', ({ pointerType }) => {
  if (pointerType !== 'mouse') return;
  closeTimer = setTimeout(() => {
    if (!contents.querySelector(':focus-visible')) contents.open = false;
  }, 250);
});

contents.addEventListener('focusout', ({ relatedTarget }) => {
  if (!contents.contains(relatedTarget) && !contents.matches(':hover')) contents.open = false;
});

document.addEventListener('pointerdown', event => {
  if (!contents.contains(event.target)) contents.open = false;
});

contents.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !contents.open) return;
  event.preventDefault();
  contents.open = false;
  summary.focus();
});
