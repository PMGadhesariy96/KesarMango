// Navbar scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// Mobile menu
const burger = document.getElementById('burger');
const links = document.querySelector('.nav__links');
burger?.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav__links a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Parallax hero bg
const heroBg = document.querySelector('.hero__bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBg && y < window.innerHeight) {
    heroBg.style.transform = `scale(1.1) translateY(${y * 0.3}px)`;
  }
});

// Copy order number with toast feedback
const copyNumberBtn = document.getElementById('copyNumberBtn');
const copyToast = document.getElementById('copyToast');
let toastTimer;

function showCopyToast() {
  if (!copyToast) return;
  copyToast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    copyToast.classList.remove('show');
  }, 1800);
}

copyNumberBtn?.addEventListener('click', async () => {
  const number = copyNumberBtn.dataset.copyNumber || '9662857081';
  try {
    await navigator.clipboard.writeText(number);
  } catch (error) {
    // Fallback for older browsers or blocked clipboard permissions
    const tempInput = document.createElement('input');
    tempInput.value = number;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    tempInput.remove();
  }
  showCopyToast();
});
