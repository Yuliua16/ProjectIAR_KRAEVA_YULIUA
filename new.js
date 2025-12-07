document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.tradicii-slide');
  if (slides.length === 0) return;

  let currentSlide = 0;
  const intervalTime = 2300;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  setInterval(nextSlide, intervalTime);
});

document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.gallery-simple-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  let current = 0;
  const total = slides.length;
  let autoSlide; 

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    current = (index + total) % total;
    slides[current].classList.add('active');
  }

  function nextSlide() {
    showSlide(current + 1);
  }

  function prevSlide() {
    showSlide(current - 1);
  }

  autoSlide = setInterval(nextSlide, 5000);

  nextBtn.addEventListener('click', () => {
    clearInterval(autoSlide);
    nextSlide();
    autoSlide = setInterval(nextSlide, 5000); 
  });

  prevBtn.addEventListener('click', () => {
    clearInterval(autoSlide);
    prevSlide();
    autoSlide = setInterval(nextSlide, 5000);
  });

  const slider = document.getElementById('simpleSlider');
  slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
  slider.addEventListener('mouseleave', () => {
    autoSlide = setInterval(nextSlide, 3000);
  });
});