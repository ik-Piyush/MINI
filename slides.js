const slides = [
    { image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80', caption: 'SKIT campus life and academic excellence' },
    { image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80', caption: 'Modern learning environment at SKIT' },
    { image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', caption: 'Students and technology at SKIT' }
];

let currentSlide = 0;

function showSlide(index) {
    const slideImage = document.getElementById('slideImage');
    const slideCaption = document.getElementById('slideCaption');

    if (!slideImage || !slideCaption) return;

    slideImage.src = slides[index].image;
    slideCaption.textContent = slides[index].caption;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentSlide);

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    setInterval(nextSlide, 3000);
});
