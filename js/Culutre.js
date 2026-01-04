// ظهور الأقسام عند التمرير
const sections = document.querySelectorAll('.content-section');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// تفعيل اختيار المربع عند الضغط
sections.forEach(section => {
    section.addEventListener('click', () => {
        sections.forEach(s => s.classList.remove('active'));
        section.classList.add('active');
    });
});

// popup عند الضغط على صورة الجاليري
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const src = item.querySelector('img').src;
        const popup = document.createElement('div');
        popup.style.cssText = `
            position: fixed; inset: 0;
            background: rgba(0,0,0,0.8);
            display: flex; align-items: center; justify-content: center;
            z-index: 10000;
        `;
        const img = document.createElement('img');
        img.src = src;
        img.style.cssText = 'max-width:90%; max-height:90%; border-radius:15px;';
        popup.appendChild(img);
        document.body.appendChild(popup);

        popup.addEventListener('click', () => popup.remove());
    });
});