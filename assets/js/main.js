'use strict';

/* ==========================================================================
   IIM Bodh Gaya — Hostel Page Script
   - Renders hostel cards from HOSTELS manifest (hostels-data.js)
   - Auto-detects which photos exist per hostel folder (no hardcoding needed)
   - Lightweight lightbox gallery
   - No external network calls, no cookies, no local/session storage of PII
   ========================================================================== */

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mainNav.classList.remove('open'))
);

/* ---------- Utility: check if an image exists (HEAD-less, uses onload/onerror) ---------- */
function imageExists(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

/* ---------- Discover available photos for a hostel folder ---------- */
async function discoverPhotos(folder) {
  const found = [];
  for (let i = 1; i <= MAX_PHOTOS_PER_HOSTEL; i++) {
    for (const ext of IMAGE_EXTENSIONS) {
      const path = `assets/media/images/${folder}/photo${i}.${ext}`;
      // eslint-disable-next-line no-await-in-loop
      if (await imageExists(path)) {
        found.push(path);
        break; // stop trying other extensions for this index
      }
    }
  }
  return found;
}

/* ---------- Render hostel cards ---------- */
const hostelGrid = document.getElementById('hostelGrid');
const photoCache = new Map(); // folder -> [paths]

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2);
}

HOSTELS.forEach(hostel => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'hostel-card';
  card.setAttribute('data-hostel', hostel.id);
  card.innerHTML = `
    <div class="thumb" id="thumb-${hostel.id}">
      <span class="fallback-initial">${initials(hostel.name)}</span>
    </div>
    <div class="card-body">
      <span class="tag">${hostel.tag}</span>
      <h3>${hostel.name}</h3>
      <p>${hostel.blurb}</p>
    </div>
  `;
  card.addEventListener('click', () => loadGallery(hostel));
  hostelGrid.appendChild(card);

  // Try to set a thumbnail from photo1 as soon as it's discovered
  discoverPhotos(hostel.folder).then(paths => {
    photoCache.set(hostel.folder, paths);
    if (paths.length) {
      const thumb = document.getElementById(`thumb-${hostel.id}`);
      thumb.innerHTML = `<img src="${paths[0]}" alt="${hostel.name}" loading="lazy">`;
    }
  });
});

/* ---------- Gallery + Lightbox ---------- */
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
let currentGallery = [];
let currentIndex = 0;

async function loadGallery(hostel) {
  galleryGrid.innerHTML = `<p class="gallery-placeholder">Loading ${hostel.name} photos…</p>`;
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });

  const paths = photoCache.get(hostel.folder) || await discoverPhotos(hostel.folder);
  photoCache.set(hostel.folder, paths);

  if (!paths.length) {
    galleryGrid.innerHTML = `<p class="gallery-placeholder">No photos uploaded yet for ${hostel.name}. Add images to assets/media/images/${hostel.folder}/ named photo1.jpg, photo2.jpg, etc.</p>`;
    return;
  }

  currentGallery = paths;
  galleryGrid.innerHTML = '';
  paths.forEach((src, idx) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${hostel.name} photo ${idx + 1}`;
    img.loading = 'lazy';
    img.addEventListener('click', () => openLightbox(idx));
    galleryGrid.appendChild(img);
  });
}

function openLightbox(idx) {
  currentIndex = idx;
  lightboxImg.src = currentGallery[currentIndex];
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}
function showRelative(delta) {
  if (!currentGallery.length) return;
  currentIndex = (currentIndex + delta + currentGallery.length) % currentGallery.length;
  lightboxImg.src = currentGallery[currentIndex];
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => showRelative(-1));
document.getElementById('lightboxNext').addEventListener('click', () => showRelative(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showRelative(-1);
  if (e.key === 'ArrowRight') showRelative(1);
});
