// 1. قاعدة بيانات القطاعات التسعة
const sectorsData = [
    { id: 'water', name: 'المياه', icon: 'fa-faucet-drip', stat1: '15,000م', stat2: '12 بئر', desc: 'استهداف مباشر للخطوط الناقلة وآبار المياه لتعطيش الأحياء السكنية.', interv: 'قامت فرق الطوارئ بوصل خطوط بديلة في منطقة وسط المدينة وتشغيل بئر ناصر.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'waste', name: 'النفايات', icon: 'fa-trash-can', stat1: '12,000 طن', stat2: '22 آلية', desc: 'تراكم النفايات في الشوارع المزدحمة بالنازحين نتيجة تدمير آليات الجمع.', interv: 'تم ترحيل 3000 طن من النفايات لنقاط تجميع مؤقتة بالتعاون مع لجان الأحياء.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'sewage', name: 'الصرف الصحي', icon: 'fa-house-flood-water', stat1: '8,000م', stat2: '5 محطات', desc: 'تدمير الخطوط الرئيسية للصرف الصحي مما أدى لفيضانات في مناطق منخفضة.', interv: 'معالجة الانسدادات الطارئة وفتح خطوط التصريف لمنع انتشار الأوبئة.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'roads', name: 'الطرق', icon: 'fa-road-barrier', stat1: '45,000 م2', stat2: '18 شارع', desc: 'تدمير كلي وجزئي في طبقات الأسفلت والأرصفة في الشوارع الحيوية.', interv: 'تسوية الطرق الترابية لتسهيل مرور سيارات الإسعاف وناقلات المياه.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'buildings', name: 'المباني', icon: 'fa-city', stat1: '35 مبنى', stat2: '4 مقرات', desc: 'استهداف المباني الإدارية والمراكز الخدمية التابعة للبلدية.', interv: 'حصر الأضرار الهيكلية وتأمين الأجزاء الآيلة للسقوط في المقرات الخدمية.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'parks', name: 'المرافق', icon: 'fa-tree-city', stat1: '10 منتزهات', stat2: '3 ملاعب', desc: 'تخريب المساحات الخضراء والمنتزهات العامة التي تخدم المواطنين.', interv: 'إزالة الركام من محيط الحدائق العامة تمهيداً لإعادة تأهيلها مستقبلاً.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'electricity', name: 'الكهرباء', icon: 'fa-bolt', stat1: '60 محول', stat2: '15كم سلك', desc: 'انقطاع كامل للتيار الكهربائي نتيجة تدمير الشبكات والمحولات الرئيسية.', interv: 'تركيب وحدات طاقة شمسية لآبار المياه والمراكز الصحية لضمان الخدمة.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'planting', name: 'التشجير', icon: 'fa-seedling', stat1: '2,500 شجرة', stat2: '12 مشتل', desc: 'اقتلاع الأشجار المعمرة وتدمير المشاتل المركزية التابعة للمدينة.', interv: 'بدء حملة تشجير رمزية في مراكز الإيواء لتحسين الحالة النفسية.', workVid: '#', workPdf: '#', workImg: '#' },
    { id: 'vehicles', name: 'الآليات', icon: 'fa-truck-pickup', stat1: '14 آلية', stat2: '9 جرافات', desc: 'خروج معظم الآليات الثقيلة عن الخدمة نتيجة الاستهداف المباشر.', interv: 'صيانة طارئة للآليات المتضررة جزئياً لضمان استمرار العمل الميداني.', workVid: '#', workPdf: '#', workImg: '#' }
];

// 2. توليد الأزرار العلوية
function initGrid() {
    const grid = document.getElementById('main-grid');
    if (!grid) return;
    
    grid.innerHTML = sectorsData.map(s => `
        <div class="sector-btn" id="btn-${s.id}" onclick="updateContent('${s.id}')">
            <i class="fas ${s.icon}"></i>
            <span>${s.name}</span>
        </div>
    `).join('');
}

// 3. تحديث المحتوى
function updateContent(sectorId) {
    const data = sectorsData.find(s => s.id === sectorId);
    if (!data) return;

    // تمييز الزر النشط
    document.querySelectorAll('.sector-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`btn-${sectorId}`);
    if(btn) btn.classList.add('active');

    // أنيميشن باستخدام GSAP
    gsap.to("#display-panel", { opacity: 0, y: 20, duration: 0.3, onComplete: () => {
        document.getElementById('view-title').innerText = `قطاع ${data.name}`;
        document.getElementById('view-desc').innerText = `"${data.desc}"`;
        document.getElementById('stat-1').innerText = data.stat1;
        document.getElementById('stat-2').innerText = data.stat2;
        document.getElementById('view-interv').innerText = data.interv;
        
        // روابط الروابط
        document.getElementById('link-work-vid').href = data.workVid;
        document.getElementById('link-work-pdf').href = data.workPdf;
        document.getElementById('link-work-img').href = data.workImg;

        // توليد الصور من مجلد img
        const slider = document.getElementById('image-scroll-container');
        const nums = [1, 2, 3, 4]; // عدد الصور المتوقع لكل قطاع
        
        slider.innerHTML = nums.map(n => `
            <img src="img/${data.id}${n}.jpg" 
                 class="slide-img" 
                 onerror="this.src='img/1.jpg'">
        `).join('');

        gsap.to("#display-panel", { opacity: 1, y: 0, duration: 0.5 });
    }});
}

// 4. تحريك السلايدر
function moveSlider(val) {
    const slider = document.getElementById('image-scroll-container');
    slider.scrollBy({ left: val, behavior: 'smooth' });
}

// 5. التشغيل عند التحميل
window.onload = () => {
    initGrid();
    updateContent('water');
};