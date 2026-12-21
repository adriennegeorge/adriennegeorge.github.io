const photos = Array.from(document.querySelectorAll('.zoom'));
const viewer = document.querySelector('dialog');
const image = viewer.querySelector('img');
const counter = viewer.querySelector('span');
let position = 0;
function show(index) {
  position = (index + photos.length) % photos.length;
  image.alt = photos[position].querySelector('img').alt;
  image.src = photos[position].href;
  counter.textContent = (position + 1) + ' / ' + photos.length;
}
if (viewer.showModal) {
  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => show(position + Number(button.dataset.step))));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(position - 1);
    if (event.key === 'ArrowRight') show(position + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
