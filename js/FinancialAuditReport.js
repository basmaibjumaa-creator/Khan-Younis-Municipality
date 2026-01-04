// مصفوفة البيانات (يمكن استبدالها بطلب API مستقبلاً)
const allReports = [
    [
        { title: "تقرير سنة 2022", date: "2023-04-30" },
        { title: "موازنة بلدية خان يونس المصدقة للعام 2021", date: "2022-04-23" },
        { title: "تقرير سنة 2021", date: "2021-12-22" }
    ],
    [
        { title: "الموازنة المقروءة لبلدية خان يونس 2021", date: "2021-12-21" },
        { title: "موازنة بلدية خان يونس المصدقة للعام 2022", date: "2021-12-20" },
        { title: "تقرير سنة 2020", date: "2021-05-09" }
    ],
    [
        { title: "تقرير المدقق المالي لعام 2019", date: "2020-03-15" },
        { title: "الحسابات الختامية لعام 2018", date: "2019-02-10" }
    ]
];

/**
 * وظيفة تغيير الصفحة وعرض التقارير الخاصة بها
 */
function changePage(pageNumber, element) {
    const container = document.getElementById('reportsContainer');
    
    // 1. تحديث حالة الأزرار النشطة
    document.querySelectorAll('.page-link').forEach(btn => btn.classList.remove('active'));
    if(element) element.classList.add('active');

    // 2. مسح المحتوى الحالي مع تأثير بصري بسيط
    container.style.opacity = '0';

    setTimeout(() => {
        container.innerHTML = '';
        const pageData = allReports[pageNumber - 1];

        // 3. بناء العناصر الجديدة
        pageData.forEach((report, index) => {
            const card = document.createElement('div');
            card.className = 'report-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="report-icon"><i class="fas fa-file-pdf"></i></div>
                <div class="report-info">
                    <h3>${report.title}</h3>
                    <div class="report-date"><i class="far fa-calendar-alt"></i> ${report.date}</div>
                </div>
                <div class="status" style="color: #27ae60; font-weight: bold; font-size: 0.9rem;">
                    <i class="fas fa-check-double"></i> تم التدقيق
                </div>
                <a href="#" class="download-btn">
                    <i class="fas fa-download"></i> PDF
                </a>
            `;
            container.appendChild(card);
        });
        
        container.style.opacity = '1';
    }, 200);
}

// تشغيل الصفحة الأولى عند تحميل المتصفح
window.addEventListener('DOMContentLoaded', () => {
    const defaultBtn = document.getElementById('defaultPage');
    if(defaultBtn) defaultBtn.click();
});