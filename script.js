document.addEventListener('DOMContentLoaded', () => {

  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    });
  });

  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  const staggerGroups = document.querySelectorAll(
    '.about-grid, .spec-grid, .connectivity-grid, .developer-inner, .connectivity-points'
  );

  staggerGroups.forEach(group => {
    group.querySelectorAll('.fade-in').forEach((el, i) => {
      el.dataset.delay = i * 130;
    });
  });

  fadeEls.forEach(el => observer.observe(el));

  const slider    = document.getElementById('amenitiesSlider');
  const prevBtn   = document.getElementById('amenityPrev');
  const nextBtn   = document.getElementById('amenityNext');
  const cards     = slider.querySelectorAll('.amenity-card');
  const visibleCount = () => window.innerWidth > 1024 ? 4 : window.innerWidth > 600 ? 3 : 2;

  let offset = 0;
  const totalCards = cards.length;

  function updateSlider() {
    const visible  = visibleCount();
    const maxOffset = totalCards - visible;

    if (offset < 0) offset = 0;
    if (offset > maxOffset) offset = maxOffset;

    cards.forEach((card, i) => {
      card.style.order = ((i - offset + totalCards) % totalCards).toString();
    });
  }

  prevBtn.addEventListener('click', () => {
    offset--;
    updateSlider();
  });

  nextBtn.addEventListener('click', () => {
    offset++;
    updateSlider();
  });

  const planTabs   = document.querySelectorAll('.plan-tab');
  const planImages = {
    floor  : 'https://placehold.co/700x450/f5f0e8/c9a96e?text=Floor+Plan+View',
    site   : 'https://placehold.co/700x450/f0e8d5/a8823e?text=Site+Plan+View',
    master : 'https://placehold.co/700x450/e8e0d0/8a6a2e?text=Master+Plan+View'
  };
  const planImg = document.querySelector('.plan-image img');

  planTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      planTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const type = tab.dataset.tab;
      if (planImg && planImages[type]) {
        planImg.style.opacity = '0';
        planImg.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
          planImg.src = planImages[type];
          planImg.style.opacity = '1';
        }, 300);
      }
    });
  });

  const sections  = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--gold)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => sectionObserver.observe(sec));

});