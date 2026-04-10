// =============================================
// SILK HERITAGE – JavaScript
// =============================================

/* === NAVBAR SCROLL EFFECT === */
const navbar = document.getElementById('navbar');
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

/* === HAMBURGER MOBILE MENU === */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

hamburgerBtn.addEventListener('click', () => {
  hamburgerBtn.classList.toggle('open');
  mobileMenuOverlay.classList.toggle('open');
  document.body.style.overflow = mobileMenuOverlay.classList.contains('open') ? 'hidden' : '';
});

closeMenuBtn.addEventListener('click', () => {
  hamburgerBtn.classList.remove('open');
  mobileMenuOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburgerBtn.classList.remove('open');
    mobileMenuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* === ACTIVE NAV LINK ON SCROLL === */
function updateActiveNav() {
  const sections = ['home', 'categories', 'featured', 'about', 'contact'];
  const navLinkEls = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 100) current = id;
    }
  });
  navLinkEls.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

/* === TESTIMONIAL SLIDER === */
let currentTestimonial = 0;
const track = document.getElementById('testimonialTrack');
const dots = document.querySelectorAll('.dot');
const totalTestimonials = dots.length;

function goToTestimonial(index) {
  currentTestimonial = index;
  const cardWidth = track.children[0].offsetWidth + 28; // gap
  const isMobile = window.innerWidth <= 640;
  const isTablet = window.innerWidth <= 900;
  const visibleCount = isMobile ? 1 : isTablet ? 1 : 3;
  const maxOffset = Math.max(0, (totalTestimonials - visibleCount) * cardWidth);
  const offset = Math.min(index * cardWidth, maxOffset);
  track.style.transform = `translateX(-${offset}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

// Auto-advance testimonials
let testimonialsTimer = setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
  goToTestimonial(currentTestimonial);
}, 5000);

track.addEventListener('mouseenter', () => clearInterval(testimonialsTimer));
track.addEventListener('mouseleave', () => {
  testimonialsTimer = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    goToTestimonial(currentTestimonial);
  }, 5000);
});

/* === ENQUIRY FORM === */
const enquiryForm = document.getElementById('enquiryForm');

enquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const mobile = document.getElementById('custMobile').value.trim();
  const category = document.getElementById('custCategory').value;
  const budget = document.getElementById('custBudget').value;
  const message = document.getElementById('custMessage').value.trim();

  let valid = true;

  // Validate name
  const nameError = document.getElementById('nameError');
  if (!name) {
    nameError.classList.add('show');
    valid = false;
  } else {
    nameError.classList.remove('show');
  }

  // Validate mobile
  const mobileError = document.getElementById('mobileError');
  const mobileStripped = mobile.replace(/[\s+\-()]/g, '');
  if (!mobileStripped || !/^\d{10}$/.test(mobileStripped)) {
    mobileError.classList.add('show');
    valid = false;
  } else {
    mobileError.classList.remove('show');
  }

  if (!valid) return;

  // Build WhatsApp message
  let waMsg = `Hello! I am interested in your sarees.%0A%0A`;
  waMsg += `*Name:* ${encodeURIComponent(name)}%0A`;
  waMsg += `*Mobile:* ${encodeURIComponent(mobile)}%0A`;
  if (category) waMsg += `*Category:* ${encodeURIComponent(category)}%0A`;
  if (budget) waMsg += `*Budget:* ${encodeURIComponent(budget)}%0A`;
  if (message) waMsg += `*Message:* ${encodeURIComponent(message)}%0A`;

  const waLink = `https://wa.me/919876543210?text=${waMsg}`;
  window.open(waLink, '_blank');
});

/* === QUICK WHATSAPP ENQUIRE === */
window.openWhatsApp = function(productName) {
  const msg = `Hello! I am interested in the *${productName}* from Silk Heritage. Please share more details and pricing.`;
  const waLink = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
  window.open(waLink, '_blank');
};

/* === SCROLL REVEAL ANIMATION === */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply reveal to cards and sections
document.querySelectorAll(
  '.category-card, .promise-card, .product-card, .testimonial-card, .highlight-item'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
  revealObserver.observe(el);
});

/* === SMOOTH SCROLL FOR ALL ANCHOR LINKS === */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* === INPUT REAL-TIME VALIDATION === */
document.getElementById('custName').addEventListener('input', function() {
  if (this.value.trim()) {
    document.getElementById('nameError').classList.remove('show');
  }
});
document.getElementById('custMobile').addEventListener('input', function() {
  const stripped = this.value.replace(/[\s+\-()]/g, '');
  if (/^\d{10}$/.test(stripped)) {
    document.getElementById('mobileError').classList.remove('show');
  }
});
