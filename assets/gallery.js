const viewer = document.querySelector('dialog');
const largePhoto = viewer.querySelector('img');

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.photo-button')) {
    link.addEventListener('click', (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumbnail = link.querySelector('img');
      largePhoto.src = thumbnail.currentSrc || thumbnail.src;
      largePhoto.alt = thumbnail.alt;
      viewer.showModal();
    });
  }
}
