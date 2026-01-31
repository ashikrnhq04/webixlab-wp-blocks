/******/ (() => { // webpackBootstrap
/*!************************************!*\
  !*** ./src/dynamic-slider/view.js ***!
  \************************************/
/**
 * Frontend JavaScript for the Dual Slider Block
 */

document.addEventListener('DOMContentLoaded', function () {
  const sliders = document.querySelectorAll('.wp-block-telex-dual-slider .slider-container');
  sliders.forEach(function (slider) {
    const slides = slider.querySelectorAll('.slide, .review');
    const prevBtn = slider.querySelector('.slider-nav.prev');
    const nextBtn = slider.querySelector('.slider-nav.next');
    const dots = slider.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    if (slides.length <= 1) {
      return;
    }
    function showSlide(index) {
      slides.forEach(function (slide, i) {
        slide.classList.remove('active');
      });
      dots.forEach(function (dot, i) {
        dot.classList.remove('active');
      });
      if (index >= slides.length) {
        currentSlide = 0;
      } else if (index < 0) {
        currentSlide = slides.length - 1;
      } else {
        currentSlide = index;
      }
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }
    function nextSlide() {
      showSlide(currentSlide + 1);
    }
    function prevSlide() {
      showSlide(currentSlide - 1);
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', prevSlide);
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', nextSlide);
    }
    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        showSlide(index);
      });
    });
    let autoplayInterval = setInterval(nextSlide, 5000);
    slider.addEventListener('mouseenter', function () {
      clearInterval(autoplayInterval);
    });
    slider.addEventListener('mouseleave', function () {
      autoplayInterval = setInterval(nextSlide, 5000);
    });
    let touchStartX = 0;
    let touchEndX = 0;
    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    });
    slider.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
    function handleSwipe() {
      if (touchEndX < touchStartX - 50) {
        nextSlide();
      }
      if (touchEndX > touchStartX + 50) {
        prevSlide();
      }
    }
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map