    const pageButtons = document.querySelectorAll('.pagination-btn');

    pageButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // إزالة التفعيل من الكل
            pageButtons.forEach(b => {
                b.classList.remove('bg-red-500', 'text-white');
                b.classList.add('text-slate-400');
            });

            // تفعيل الزر المضغوط
            btn.classList.add('bg-red-500', 'text-white');
            btn.classList.remove('text-slate-400');
        });
    });