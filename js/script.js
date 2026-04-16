// Liberation War 1971 - Custom JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Live Clock & Date
  function updateClock() {
    const now = new Date();
    const englishTime = now.toLocaleTimeString('en-US', {hour12: false});
    const englishDate = now.toLocaleDateString('en-US', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'});
    
    // Bangla
    const banglaNums = '০১২৩৪৫৬৭৮৯';
    const engNums = '0123456789';
    const banglaTime = englishTime.replace(/[0-9]/g, c => banglaNums[engNums.indexOf(c)]);
const monthsBn = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
const banglaDate = now.toLocaleDateString('bn-BD', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'}) || `শহীদ দিবস ${now.getDate()} ${monthsBn[now.getMonth()]} ${now.getFullYear()}`;
    
    document.getElementById('live-clock-en').textContent = englishTime;
    document.getElementById('live-date-en').textContent = englishDate;
    document.getElementById('live-clock-bn').textContent = banglaTime;
    document.getElementById('live-date-bn').textContent = banglaDate;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Fade-in animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });

  document.querySelectorAll('.fade-in, .card, section').forEach(el => {
    observer.observe(el);
  });

  // Initialize Bootstrap Carousel
  const heroCarousel = document.querySelector('#hero-carousel');
  if (heroCarousel) {
    const bsCarousel = new bootstrap.Carousel(heroCarousel, {
      interval: 5000,
      wrap: true
    });
  }

  // Gallery Modals
  const galleryImages = document.querySelectorAll('.gallery-img');
  const galleryModal = document.getElementById('galleryModal');
  const modalImg = document.getElementById('modalImage');

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      const modal = new bootstrap.Modal(galleryModal);
      modal.show();
    });
  });

  // Contact Form Handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Simple validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      if (name && email && message) {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
      } else {
        alert('Please fill in all fields.');
      }
    });
  }

  // Navbar smooth scroll for anchor links (if needed)
  document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Close modals on escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const modals = document.querySelectorAll('.modal.show');
      modals.forEach(modal => {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) bsModal.hide();
      });
    }
  });
});
