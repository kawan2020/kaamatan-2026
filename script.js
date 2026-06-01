class UniversalCarousel {
  constructor(sectionId, trackId, descId, dotsId, isVideo = false) {
    this.section = document.getElementById(sectionId);
    this.track = document.getElementById(trackId);
    this.descTarget = document.getElementById(descId);
    this.dotsContainer = document.getElementById(dotsId);
    this.slides = Array.from(this.track.children);
    this.isVideo = isVideo;
    
    this.currentIndex = 0;
    this.totalSlides = this.slides.length;
    this.init();
  }
  init() {
    this.slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.goToSlide(index));
      this.dotsContainer.appendChild(dot);
    });
    this.section.querySelector('.arrow-btn.prev').addEventListener('click', () => this.prevSlide());
    this.section.querySelector('.arrow-btn.next').addEventListener('click', () => this.nextSlide());
    window.addEventListener('resize', () => this.updatePosition());
    this.updatePosition();
  }
  updatePosition() {
    this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    
    const currentDescription = this.slides[this.currentIndex].getAttribute('data-desc');
    this.descTarget.textContent = currentDescription;
    const dots = this.dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === this.currentIndex);
    });
    if (this.isVideo) {
      this.slides.forEach((slide, idx) => {
        const videoElement = slide.querySelector('video');
        if (videoElement && idx !== this.currentIndex) {
          videoElement.pause();
        }
      });
    }
  }
  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
    this.updatePosition();
  }
  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
    this.updatePosition();
  }
  goToSlide(index) {
    this.currentIndex = index;
    this.updatePosition();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Section 2: Scenery
  new UniversalCarousel('scenery-section', 'scenery-track', 'scenery-desc', 'scenery-dots', false);
  
  // Section 3: Food
  new UniversalCarousel('food-section', 'food-track', 'food-desc', 'food-dots', false);
  
  // Section 4: Trip Videos
  new UniversalCarousel('trip-section', 'trip-track', 'trip-desc', 'trip-dots', true);
});
