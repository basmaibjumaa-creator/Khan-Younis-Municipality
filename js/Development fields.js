    function toggleAccordion(button) {
        const item = button.parentElement;
        const isActive = item.classList.contains('item-active');
        
        // إغلاق الكل أولاً
        document.querySelectorAll('.accordion-item-main').forEach(el => {
            el.classList.remove('item-active');
        });

        // فتح الحالي إذا لم يكن نشطاً
        if (!isActive) {
            item.classList.add('item-active');
        }
    }