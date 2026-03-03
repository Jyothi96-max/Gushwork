// Sticky Banner
const banner = document.querySelector('.sticky-banner');
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  if (window.scrollY > hero.offsetHeight) {
    banner.style.top = "0";
  } else {
    banner.style.top = "-60px";
  }
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    answer.style.display =
      answer.style.display === 'block' ? 'none' : 'block';
  });
});

// Carousel
const track = document.querySelector('.carousel-track');
document.querySelector('.next').onclick = () =>
  track.scrollBy({ left: 300, behavior: 'smooth' });

document.querySelector('.prev').onclick = () =>
  track.scrollBy({ left: -300, behavior: 'smooth' });