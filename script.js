// Topo muda ao rolar
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Animacao ao aparecer na tela
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Carrossel
const slides = Array.from(document.querySelectorAll('.slide'));
const dotsBox = document.getElementById('carDots');
const total = slides.length;
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
  dot.addEventListener('click', () => { goTo(i); restart(); });
  dotsBox.appendChild(dot);
});
const dots = Array.from(dotsBox.children);

function render() {
  slides.forEach((slide, i) => {
    slide.classList.remove('is-active', 'is-prev', 'is-next');
    if (i === current) slide.classList.add('is-active');
    else if (i === (current - 1 + total) % total) slide.classList.add('is-prev');
    else if (i === (current + 1) % total) slide.classList.add('is-next');
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

function goTo(index) {
  current = (index + total) % total;
  render();
}

function restart() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 4500);
}

document.querySelector('.car-btn.next').addEventListener('click', () => { goTo(current + 1); restart(); });
document.querySelector('.car-btn.prev').addEventListener('click', () => { goTo(current - 1); restart(); });

// Arrastar com o dedo no celular
let startX = 0;
const track = document.getElementById('carTrack');
track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 40) { goTo(current + (diff < 0 ? 1 : -1)); restart(); }
});

// Pausa quando o mouse esta em cima
track.addEventListener('mouseenter', () => clearInterval(timer));
track.addEventListener('mouseleave', restart);

render();
restart();

