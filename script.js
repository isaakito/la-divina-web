const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const nav = document.querySelector('.nav');

// Navbar: fondo blur al hacer scroll
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll);
onScroll();

// Menú móvil
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const icon = burger.querySelector('i');
  icon.className = mobileMenu.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  document.getElementById('burger').querySelector('i').className = 'fa-solid fa-bars';
}));

// Aparición al hacer scroll
const revealables = document.querySelectorAll('.section__head, .promos, .carta, .galeria, .carousel, .croquis, .croquis__node, .mapa, .comunidad__grid, .contacto');
const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealables.forEach(el => { el.classList.add('reveal'); obs.observe(el); });

// Lightbox carrusel + pausa táctil
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox ? lightbox.querySelector('.lightbox__img') : null;
const lightboxClose = lightbox ? lightbox.querySelector('.lightbox__close') : null;
const carouselTrack = document.querySelector('.carousel__track');
const carousel = document.querySelector('.carousel');
const mobileCarouselQuery = window.matchMedia('(max-width: 900px)');
let carouselPausedByUser = false;

let mobileCarouselInView = false;
let mobileCarouselFrame = 0;
let mobileCarouselLastFrame = 0;
let mobileCarouselCycleWidth = 0;
let mobileCarouselPendingDistance = 0;
let mobileCarouselInteracting = false;
let mobileCarouselResumeTimer;

function measureMobileCarouselCycle() {
  if (!carousel || !carouselTrack || carouselTrack.children.length < 9) return;
  mobileCarouselCycleWidth = carouselTrack.children[8].offsetLeft - carouselTrack.children[0].offsetLeft;
}

function normalizeMobileCarouselPosition() {
  if (!carousel || !mobileCarouselCycleWidth) return;
  if (carousel.scrollLeft >= mobileCarouselCycleWidth) {
    carousel.scrollLeft -= mobileCarouselCycleWidth;
    mobileCarouselPendingDistance = 0;
  } else if (mobileCarouselInteracting && carousel.scrollLeft <= 0) {
    carousel.scrollLeft += mobileCarouselCycleWidth;
    mobileCarouselPendingDistance = 0;
  }
}

function animateMobileCarousel(timestamp) {
  mobileCarouselFrame = 0;
  if (!mobileCarouselQuery.matches || !mobileCarouselInView || !carousel) return;

  if (mobileCarouselLastFrame && !carouselPausedByUser && !mobileCarouselInteracting) {
    const elapsed = Math.min((timestamp - mobileCarouselLastFrame) / 1000, 0.05);
    mobileCarouselPendingDistance += elapsed * (mobileCarouselCycleWidth / 30);
    if (mobileCarouselPendingDistance >= 1) {
      carousel.scrollLeft += mobileCarouselPendingDistance;
      mobileCarouselPendingDistance = 0;
      normalizeMobileCarouselPosition();
    }
  }

  mobileCarouselLastFrame = timestamp;
  mobileCarouselFrame = requestAnimationFrame(animateMobileCarousel);
}

function startMobileCarousel() {
  if (!mobileCarouselQuery.matches || !mobileCarouselInView || mobileCarouselFrame) return;
  measureMobileCarouselCycle();
  mobileCarouselLastFrame = 0;
  mobileCarouselPendingDistance = 0;
  mobileCarouselFrame = requestAnimationFrame(animateMobileCarousel);
}

function stopMobileCarousel() {
  if (mobileCarouselFrame) cancelAnimationFrame(mobileCarouselFrame);
  mobileCarouselFrame = 0;
  mobileCarouselLastFrame = 0;
}

if (carousel && carouselTrack) {
  const mobileCarouselObserver = new IntersectionObserver(entries => {
    mobileCarouselInView = entries[0].isIntersecting;
    if (mobileCarouselInView) startMobileCarousel();
    else stopMobileCarousel();
  });
  mobileCarouselObserver.observe(carousel);

  carousel.addEventListener('scroll', normalizeMobileCarouselPosition, { passive: true });
  carousel.addEventListener('pointerdown', () => {
    if (!mobileCarouselQuery.matches) return;
    mobileCarouselInteracting = true;
    mobileCarouselPendingDistance = 0;
    clearTimeout(mobileCarouselResumeTimer);
  }, { passive: true });

  const resumeAfterInteraction = () => {
    if (!mobileCarouselInteracting) return;
    mobileCarouselResumeTimer = setTimeout(() => {
      mobileCarouselInteracting = false;
      normalizeMobileCarouselPosition();
    }, 1000);
  };

  window.addEventListener('pointerup', resumeAfterInteraction, { passive: true });
  window.addEventListener('pointercancel', resumeAfterInteraction, { passive: true });
  mobileCarouselQuery.addEventListener('change', () => {
    if (mobileCarouselQuery.matches) startMobileCarousel();
    else {
      stopMobileCarousel();
      carousel.scrollLeft = 0;
    }
  });
  window.addEventListener('resize', measureMobileCarouselCycle, { passive: true });
}

function openLightbox(src) {
  if (!lightbox || !lightboxImg || !src) return false;
  if (src.includes('gradient') || src.trim() === '') return false;
  lightboxImg.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (carouselTrack) carouselTrack.style.animationPlayState = 'paused';
  carouselPausedByUser = true;
  return true;
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (carouselTrack) carouselTrack.style.animationPlayState = '';
  carouselPausedByUser = false;
  if (lightboxImg) lightboxImg.src = '';
}

function toggleCarouselPause() {
  if (!carouselTrack) return;
  carouselPausedByUser = !carouselPausedByUser;
  carouselTrack.style.animationPlayState = carouselPausedByUser ? 'paused' : '';
  // Auto-reanudar tras 3.5s si se pausó manualmente (para feedback en placeholders)
  if (carouselPausedByUser) {
    setTimeout(() => {
      if (carouselPausedByUser && lightbox && !lightbox.classList.contains('open')) {
        carouselPausedByUser = false;
        carouselTrack.style.animationPlayState = '';
      }
    }, 3500);
  }
}

document.querySelectorAll('.carousel__item').forEach(item => {
  const handler = () => {
    let src = '';
    const img = item.querySelector('img');
    if (img && img.getAttribute('src')) {
      src = img.getAttribute('src');
    } else {
      const bg = getComputedStyle(item).backgroundImage;
      const m = bg && bg.match(/url\(["']?(.*?)["']?\)/);
      if (m && m[1]) src = m[1];
    }
    const opened = openLightbox(src);
    if (!opened) {
      // Si no hay imagen real, igual pausar carrusel como feedback
      toggleCarouselPause();
    }
  };
  item.addEventListener('click', handler);
});

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
}

// Formulario -> WhatsApp
document.getElementById('reservaForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const tel = document.getElementById('tel').value.trim();
  const fecha = document.getElementById('fecha').value;
  const personas = document.getElementById('personas').value;
  const ocasion = document.getElementById('ocasion').value.trim();

  const msg = encodeURIComponent(
    `Buenas tardes, me gustaría reservar una mesa en La Divina.\n\n` +
    `Nombre: ${nombre}\n` +
    `WhatsApp: ${tel}\n` +
    `Fecha: ${fecha}\n` +
    `Personas: ${personas}\n` +
    `Ocasión: ${ocasion || '—'}`
  );
  window.open(`https://wa.me/522214219941?text=${msg}`, '_blank');
});