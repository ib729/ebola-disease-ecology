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

const imageZoomLinks = document.querySelectorAll('.image-zoom-link');

imageZoomLinks.forEach(link => {
  const dialog = document.getElementById(link.getAttribute('aria-controls'));
  if (!dialog) return;

  link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    dialog.showModal();
  });

  dialog.addEventListener('click', event => {
    const image = dialog.querySelector('img');
    if (!image.naturalWidth || !image.naturalHeight) return;
    const rect = image.getBoundingClientRect();
    const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const left = rect.left + (rect.width - width) / 2;
    const top = rect.top + (rect.height - height) / 2;
    if (event.clientX < left || event.clientX > left + width ||
        event.clientY < top || event.clientY > top + height) dialog.close();
  });
});
