    // إخفاء الشاشة المؤقتة بعد التحميل
    window.addEventListener('load', () => {
        const container = document.querySelector('.container');
        container.style.opacity = 1;
    });

    // تفعيل مربع عند الضغط على أي قسم
    document.querySelectorAll('section').forEach(section => {
        section.addEventListener('click', () => {
            document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
            section.classList.add('active');
        });
    });

    // تكبير صورة الجاليري عند الضغط
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const src = item.querySelector('img').src;
            const popup = document.createElement('div');
            popup.style.cssText = `
                position: fixed; inset:0;
                background: rgba(0,0,0,0.8);
                display:flex; align-items:center; justify-content:center;
                z-index:10000;
            `;
            const img = document.createElement('img');
            img.src = src;
            img.style.cssText = 'max-width:90%; max-height:90%; border-radius:15px;';
            popup.appendChild(img);
            document.body.appendChild(popup);

            popup.addEventListener('click', () => popup.remove());
        });
    });