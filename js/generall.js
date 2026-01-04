 const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('dots');
    let current = 0;

    // توليد النقاط تلقائياً
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => changeSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function changeSlide(index) {
        // إخفاء الكل
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        // إظهار المختارة
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        current = index;
    }

    function autoPlay() {
        current = (current + 1) % slides.length;
        changeSlide(current);
    }

    // تبديل تلقائي كل 4 ثوانٍ
    setInterval(autoPlay, 4000);