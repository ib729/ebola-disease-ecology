const contents = document.querySelector('.contents');
const summary = contents.querySelector('summary');

contents.addEventListener('pointerenter', ({ pointerType }) => {
  if (pointerType === 'mouse') contents.open = true;
});

contents.addEventListener('pointerleave', ({ pointerType }) => {
  if (pointerType === 'mouse' && !contents.querySelector(':focus-visible')) contents.open = false;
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
