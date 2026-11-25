const groups = {"salon":["/assets/galeria-salon-03.jpg","/assets/salon-cuadros.jpg","/assets/salon-zona-infantil.jpg","/assets/galeria-salon-09.jpg","/assets/salon-retratos-actual.jpg","/assets/salon-estanteria-actual.jpg","/assets/detalle-peliculas.jpg"],"principal":["/assets/dormitorio-principal-vista-actual.jpg","/assets/galeria-principal-01.jpg","/assets/galeria-principal-02.jpg","/assets/galeria-principal-03.jpg","/assets/galeria-principal-07.jpg"],"interior":["/assets/dormitorio-interior-actual.jpg","/assets/dormitorio-interior-02.jpg","/assets/dormitorio-interior-03.jpg"],"cocina":["/assets/galeria-cocina-02.jpg","/assets/galeria-cocina-04.jpg","/assets/galeria-cocina-06.jpg"],"bano1":["/assets/galeria-bano1-01.jpg","/assets/galeria-bano1-05.jpg","/assets/galeria-bano1-07.jpg"],"bano2":["/assets/galeria-bano2-01.jpg","/assets/galeria-bano2-02.jpg","/assets/galeria-bano2-06.jpg"],"fachada":["/assets/galeria-fachada-02.jpg","/assets/galeria-fachada-04.jpg"],"balcon":["/assets/galeria-salon-01.jpg","/assets/galeria-salon-02.jpg"],"portal":["/assets/acceso-puerta-edificio.jpg","/assets/acceso-telefonillo.jpg","/assets/portal-reformado-entrada.jpg","/assets/acceso-ascensor.jpg","/assets/acceso-escalera.jpg","/assets/acceso-puerta-apartamento.jpg"]};
const viewer = document.querySelector('dialog');
const largePhoto = viewer.querySelector('img');
const counter = viewer.querySelector('#photo-count');
let photos = [], index = 0, label = '', touchStart = null;

const galleryText = document.documentElement.lang === 'en' ? {
  photo: 'photo',
  view: title => 'View photos: ' + title,
  count: total => ' · View ' + total + ' photos'
} : {
  photo: 'fotografía',
  view: title => 'Ver fotos: ' + title,
  count: total => ' · Ver ' + total + ' fotos'
};

function showPhoto() {
  largePhoto.src = photos[index];
  largePhoto.alt = label + ', ' + galleryText.photo + ' ' + (index + 1);
  counter.textContent = (index + 1) + ' / ' + photos.length;
}

function move(offset) {
  index = (index + offset + photos.length) % photos.length;
  showPhoto();
}

for (const link of document.querySelectorAll('.photo-button')) {
  const extra = groups[link.dataset.gallery] || [];
  const title = link.closest('figure').querySelector('figcaption');
  link.setAttribute('aria-label', galleryText.view(title.textContent));
  const count = document.createElement('span');
  count.className = 'gallery-count';
  count.textContent = galleryText.count(extra.length + 1);
  title.append(count);

  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    photos = [link.href, ...extra];
    index = 0;
    label = title.firstChild.textContent;
    showPhoto();
    viewer.showModal();
  });
}
viewer.querySelector('#prev-photo').addEventListener('click', () => move(-1));
viewer.querySelector('#next-photo').addEventListener('click', () => move(1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
});
largePhoto.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, {passive:true});
largePhoto.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].clientX - touchStart;
  touchStart = null;
  if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1);
}, {passive:true});
largePhoto.addEventListener('touchcancel', () => { touchStart = null; });