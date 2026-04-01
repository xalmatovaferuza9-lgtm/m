/* =============================================
   SEVGI SAYTI — main.js
   ============================================= */

/* ---- 1. FLOATING PETALS ---- */
function createPetals() {
  const container = document.getElementById('petals');
  if (!container) return;

  const symbols = ['✿', '❀', '✾', '♥', '♡', '❁', '❋'];
  const count = window.innerWidth < 600 ? 12 : 20;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.classList.add('petal');
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    // Random positioning & timing
    const left  = Math.random() * 100;
    const delay = Math.random() * 12;
    const dur   = 8 + Math.random() * 10;
    const size  = 0.8 + Math.random() * 1.2;

    petal.style.cssText = `
      left: ${left}%;
      animation-duration: ${dur}s;
      animation-delay: -${delay}s;
      font-size: ${size}rem;
      opacity: ${0.2 + Math.random() * 0.4};
    `;

    container.appendChild(petal);
  }
}

/* ---- 2. SCROLL REVEAL FOR CARDS ---- */
function initScrollReveal() {
  const cards = document.querySelectorAll('.gallery-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Staggered delay based on card index
        const delay = Array.from(cards).indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  cards.forEach(card => observer.observe(card));
}

/* ---- 3. MODAL ---- */
const modal      = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalQuote = document.getElementById('modalQuote');
const modalIcon  = document.getElementById('modalIcon');

const icons = {
  '01': '♥', '02': '✦', '03': '♪',
  '04': '❋', '05': '❤', '06': '☀'
};

function openModal(card) {
  const quote  = card.dataset.quote;
  const title  = card.dataset.title;
  const num    = card.querySelector('.card-number')?.textContent || '01';

  modalTitle.textContent = title  || 'Sevgim';
  modalQuote.textContent = quote  || '';
  modalIcon.textContent  = icons[num] || '♥';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function initModal() {
  if (!modal) return;

  // Open on card click (mobile & desktop)
  document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', () => openModal(card));
  });

  // Close button
  modalClose?.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ---- 4. IMAGE FALLBACK (placeholder gradient when no photo) ---- */
function initImageFallbacks() {
  const gradients = [
    'linear-gradient(135deg, #f7dde3 0%, #e8d5b0 100%)',
    'linear-gradient(135deg, #fde8ef 0%, #f7dde3 100%)',
    'linear-gradient(135deg, #ffe4ec 0%, #fde8d3 100%)',
    'linear-gradient(135deg, #f0d9e2 0%, #e8d5b0 100%)',
    'linear-gradient(135deg, #fddde8 0%, #f9e5d0 100%)',
    'linear-gradient(135deg, #f7cfd9 0%, #e8d5c0 100%)',
  ];

  document.querySelectorAll('.card-img').forEach((img, i) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const wrap = img.closest('.card-img-wrap');
      if (wrap) {
        wrap.style.background = gradients[i % gradients.length];

        // Add a decorative heart placeholder
        if (!wrap.querySelector('.img-placeholder')) {
          const ph = document.createElement('div');
          ph.className = 'img-placeholder';
          ph.innerHTML = `<span style="
            position:absolute; top:50%; left:50%;
            transform:translate(-50%,-50%);
            font-size:3rem; color:rgba(192,69,90,0.3);
            pointer-events:none; user-select:none;
          ">♥</span>`;
          ph.style.cssText = 'position:absolute;inset:0;';
          wrap.appendChild(ph);
        }
      }
    });
  });
}

/* ---- 5. LETTER SECTION REVEAL ---- */
function initLetterReveal() {
  const letter = document.querySelector('.letter-section');
  if (!letter) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  // Animate each paragraph in the letter
  const paras = letter.querySelectorAll('.letter-body p, .letter-title, .letter-from, .letter-deco');
  paras.forEach((el, i) => {
    el.style.cssText = `
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s;
    `;

    const elObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '';
          entry.target.style.transform = '';
          elObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elObserver.observe(el);
  });
}

/* ---- 6. HEART BURST ON CLICK (fun touch effect) ---- */
function initHeartBurst() {
  document.addEventListener('click', (e) => {
    // Skip if clicking on modal elements
    if (e.target.closest('.modal-box') || e.target.closest('.gallery-card')) return;

    const hearts = ['♥', '♡', '❤', '✿'];
    const h = document.createElement('span');
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      font-size: ${1 + Math.random()}rem;
      color: var(--rose-light, #e8718a);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      animation: burstHeart 0.8s ease forwards;
    `;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  });

  // Inject burst keyframe
  if (!document.querySelector('#burstStyle')) {
    const style = document.createElement('style');
    style.id = 'burstStyle';
    style.textContent = `
      @keyframes burstHeart {
        0%   { opacity: 1; transform: translate(-50%,-50%) scale(0.5); }
        60%  { opacity: 0.8; transform: translate(-50%,-80%) scale(1.3); }
        100% { opacity: 0; transform: translate(-50%,-120%) scale(0.8); }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ---- 7. HERO TITLE TYPEWRITER (gentle entrance) ---- */
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
      heroContent.style.opacity = `${1 - scrolled / (window.innerHeight * 0.8)}`;
    }
  }, { passive: true });
}

/* ---- 8. CARD HEART TOGGLE (like button) ---- */
function initHeartToggle() {
  document.querySelectorAll('.card-heart').forEach(heart => {
    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      const liked = heart.dataset.liked === 'true';
      heart.dataset.liked = !liked;
      heart.textContent = liked ? '♡' : '♥';
      heart.style.color = liked ? '' : 'var(--rose)';

      // Mini burst
      heart.style.transform = 'scale(1.5)';
      setTimeout(() => { heart.style.transform = ''; }, 200);
    });
  });
}

/* ---- INIT ALL ---- */
document.addEventListener('DOMContentLoaded', () => {
  createPetals();
  initScrollReveal();
  initModal();
  initImageFallbacks();
  initLetterReveal();
  initHeartBurst();
  initHeroParallax();
  initHeartToggle();

  console.log('💕 Sevgi sayti yuklandi. Seni sevaman!');
});