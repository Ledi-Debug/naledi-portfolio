// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
 
// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('is-open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('is-open'));
  });
}
 
// Scroll reveal + animated stat bars
const revealEls = document.querySelectorAll('.fade-up');
const statFills = document.querySelectorAll('.stat__fill');
 
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
revealEls.forEach(el => revealObserver.observe(el));
 
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.width = el.dataset.fill + '%';
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });
 
statFills.forEach(el => statObserver.observe(el));
 
// Sticky nav background intensifies on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(10, 9, 22, 0.92)';
  } else {
    nav.style.background = 'rgba(10, 9, 22, 0.7)';
  }
});