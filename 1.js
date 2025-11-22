// Smooth Scroll Animation for Buttons
document.querySelector('.explore-btn').addEventListener('click', () => {
  document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});

// Navbar Button Hover Animation
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('mouseover', () => {
    link.style.transform = 'scale(1.2)';
  });
  link.addEventListener('mouseout', () => {
    link.style.transform = 'scale(1)';
  });
});

// Fade-in Effect on Scroll
const sections = document.querySelectorAll('.content');
window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.style.opacity = '1';
      sec.style.transform = 'translateY(0)';
    }
  });
});
