// وظيفة التبديل بين الصفحات (المجلس الحالي والمجالس السابقة)
function showPage(pageNumber) {
    const content1 = document.getElementById('content1');
    const content2 = document.getElementById('content2');
    const btn1 = document.getElementById('btn1');
    const btn2 = document.getElementById('btn2');

    if (pageNumber === 1) {
        content1.classList.add('active');
        content2.classList.remove('active');
        btn1.classList.add('active');
        btn2.classList.remove('active');
    } else {
        content2.classList.add('active');
        content1.classList.remove('active');
        btn2.classList.add('active');
        btn1.classList.remove('active');
    }
    // العودة للأعلى بسلاسة عند تغيير الصفحة
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// وظيفة الأكورديون (فتح وإغلاق)
function toggleAccordion(element) {
    // تبديل الكلاس active للعنصر المختار
    element.classList.toggle('active');
    
    // اختياري: إذا أردت إغلاق الباقي عند فتح واحد جديد فك الضغط عن الكود التالي:
    /*
    const items = document.querySelectorAll('.accordion-item');
    items.forEach(item => {
        if (item !== element) item.classList.remove('active');
    });
    */
}

// التأكد من تشغيل الصفحة الأولى عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    showPage(1);
});