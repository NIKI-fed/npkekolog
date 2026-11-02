// ============================================
// КАРУСЕЛЬ ФОТО ВНУТРИ КАРТОЧКИ КЕЙСА
// ============================================

export function initCaseSliders() {
    // Для каждой карточки инициализируем слайдер
    document.querySelectorAll('.case-card__slider').forEach((slider, index) => {
        const slides = slider.querySelectorAll('.case-card__slide');
        if (slides.length <= 1) return;
        
        let currentIndex = 0;
        let autoInterval = null;
        
        // Показ слайда
        function showSlide(i) {
            if (i < 0) i = slides.length - 1;
            if (i >= slides.length) i = 0;
            currentIndex = i;
            
            slides.forEach((slide, idx) => {
                slide.classList.toggle('active', idx === currentIndex);
            });
        }
        
        // Следующий / предыдущий
        function nextSlide() {
            showSlide(currentIndex + 1);
            resetAutoPlay();
        }
        
        function prevSlide() {
            showSlide(currentIndex - 1);
            resetAutoPlay();
        }
        
        // Автопрокрутка
        function startAutoPlay() {
            stopAutoPlay();
            autoInterval = setInterval(() => {
                showSlide(currentIndex + 1);
            }, 4000);
        }
        
        function stopAutoPlay() {
            if (autoInterval) {
                clearInterval(autoInterval);
                autoInterval = null;
            }
        }
        
        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }
        
        // Кнопки (ищем по data-атрибуту)
        const card = slider.closest('.case-card');
        const prevBtn = card.querySelector(`[data-slider-prev="${index}"]`);
        const nextBtn = card.querySelector(`[data-slider-next="${index}"]`);
        
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        // Пауза при наведении
        card.addEventListener('mouseenter', stopAutoPlay);
        card.addEventListener('mouseleave', startAutoPlay);
        
        // Запуск
        startAutoPlay();
    });
}