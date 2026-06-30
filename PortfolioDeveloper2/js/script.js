/*
  Credit: lautandigital.id
*/

document.addEventListener('DOMContentLoaded', () => {

  // Tahun footer otomatis
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toggle menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Efek mengetik pada hero
  const typingText = document.getElementById('typingText');
  const roles = ['Frontend Developer', 'Backend Developer', 'Web Programmer'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];
    const displayText = isDeleting
      ? currentRole.substring(0, charIndex - 1)
      : currentRole.substring(0, charIndex + 1);

    typingText.textContent = displayText;
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 500;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();

  // Animasi counter statistik
  const stats = [
    { id: 'statProjects', target: 25 },
    { id: 'statExperience', target: 3 },
    { id: 'statClients', target: 18 }
  ];

  function animateCounter(el, target) {
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 50));
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = current;
    }, 30);
  }

  // Animasi progress bar skill
  function animateProgressBars() {
    document.querySelectorAll('.progress').forEach((bar) => {
      const level = bar.getAttribute('data-level');
      bar.style.width = level + '%';
    });
  }

  // Jalankan animasi saat elemen terlihat di layar
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      if (entry.target.id === 'about') {
        stats.forEach(({ id, target }) => {
          const el = document.getElementById(id);
          if (el) animateCounter(el, target);
        });
      }

      if (entry.target.id === 'skills') {
        animateProgressBars();
      }

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  const aboutSection = document.getElementById('about');
  const skillsSection = document.getElementById('skills');
  if (aboutSection) observer.observe(aboutSection);
  if (skillsSection) observer.observe(skillsSection);

  // Validasi dan submit form kontak (simulasi)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Mohon lengkapi semua kolom.';
        formStatus.style.color = '#dc2626';
        return;
      }

      formStatus.textContent = 'Pesan berhasil dikirim. Terima kasih, ' + name + '!';
      formStatus.style.color = '#16a34a';
      contactForm.reset();
    });
  }

  // Tombol kembali ke atas
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
