// ================================
// 1. NAVBAR — Scroll Effect
// ================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(108, 99, 255, 0.15)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ================================
// 2. NAVBAR — Active Link on Scroll
// ================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
  let current = '';

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ================================
// 3. HAMBURGER MENU — Mobile
// ================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', function () {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ================================
// 4. SMOOTH SCROLL
// ================================
navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});