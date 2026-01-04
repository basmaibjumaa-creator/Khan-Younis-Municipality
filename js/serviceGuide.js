/**
 * كود تشغيل دليل الخدمات
 * يتضمن: الترقيم، الفتح والإغلاق، ودعم التجاوب
 */

// نستخدم window.onload لضمان تحميل الـ Nav والـ Footer المستدعيين خارجياً قبل تشغيل الكود
window.onload = function() {
    
    // --- 1. تعريف المتغيرات الأساسية ---
    const sections = document.querySelectorAll('.section');
    const pageNumbersContainer = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    const sectionsPerPage = 2; // عدد الأقسام في كل صفحة
    let currentPage = 1;
    const totalPages = Math.ceil(sections.length / sectionsPerPage);

    // --- 2. تفعيل خاصية الفتح والإغلاق (Accordion) ---
    function enableAccordion() {
        sections.forEach(section => {
            const header = section.querySelector('.section-header');
            const icon = section.querySelector('.icon');

            // إزالة أي أحداث قديمة لمنع التكرار
            header.onclick = null; 

            header.onclick = function() {
                // إغلاق الأقسام الأخرى (اختياري - إذا أردت فتح قسم واحد فقط في كل مرة)
                /*
                sections.forEach(s => {
                    if (s !== section) s.classList.remove('open');
                });
                */

                section.classList.toggle('open');
                
                // تغيير شكل الأيقونة
                if (icon) {
                    icon.textContent = section.classList.contains('open') ? '−' : '+';
                }
            };
        });
    }

    // --- 3. إدارة الترقيم (Pagination Logic) ---

    function showPage(page) {
        // التأكد من أن الرقم ضمن النطاق
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;
        
        currentPage = page;

        // حساب الأقسام التي يجب إظهارها
        const start = (page - 1) * sectionsPerPage;
        const end = start + sectionsPerPage;

        sections.forEach((sec, index) => {
            if (index >= start && index < end) {
                sec.style.display = 'block';
                // تأخير بسيط لإضافة تأثير ظهور ناعم
                setTimeout(() => { sec.style.opacity = '1'; }, 10);
            } else {
                sec.style.display = 'none';
                sec.style.opacity = '0';
            }
        });

        updatePaginationUI();
        
        // العودة لأعلى الصفحة عند تغيير الترقيم (مهم للموبايل)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updatePaginationUI() {
        if (!pageNumbersContainer) return;

        pageNumbersContainer.innerHTML = '';

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.classList.add('page-btn');
            btn.textContent = i;
            
            if (i === currentPage) {
                btn.classList.add('active');
            }

            btn.onclick = () => showPage(i);
            pageNumbersContainer.appendChild(btn);
        }

        // تحديث حالة أزرار السابق والتالي
        if (prevBtn) prevBtn.disabled = (currentPage === 1);
        if (nextBtn) nextBtn.disabled = (currentPage === totalPages);
    }

    // --- 4. أحداث أزرار السابق والتالي ---
    if (prevBtn) {
        prevBtn.onclick = () => {
            if (currentPage > 1) showPage(currentPage - 1);
        };
    }

    if (nextBtn) {
        nextBtn.onclick = () => {
            if (currentPage < totalPages) showPage(currentPage + 1);
        };
    }

    // --- 5. تشغيل الوظائف عند التحميل ---
    if (sections.length > 0) {
        enableAccordion(); // تفعيل الكليك على العناوين
        showPage(1);      // عرض الصفحة الأولى
    } else {
        // إخفاء منطقة الترقيم إذا لم توجد أقسام
        const paginationArea = document.querySelector('.pagination');
        if (paginationArea) paginationArea.style.display = 'none';
    }
};