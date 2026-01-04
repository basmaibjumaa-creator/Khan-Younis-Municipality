
    const phases = [
        { title: "التهيئة والإعداد", label: "التهيئة والإعداد وحشد أصحاب العلاقة", desc: "في هذه المرحلة يتم تشكيل فريق التخطيط الأساسي، وتحديد اللجان التوجيهية من المجتمع المحلي، ووضع الجدول الزمني العام للعملية." },
        { title: "تشخيص الوضع", label: "تشخيص الوضع القائم", desc: "يتم جمع البيانات وتحليل الواقع الحالي لخان يونس وتحديد الفجوات التنموية والمشاكل الرئيسية التي تواجه المواطنين." },
        { title: "التوجهات الاستراتيجية", label: "تحديد التوجهات الاستراتيجية للمجتمع", desc: "وضع الرؤية الطموحة للمدينة وتحديد الأهداف الاستراتيجية الكبرى التي نسعى للوصول إليها خلال سنوات الخطة." },
        { title: "وثيقة الإطار التنموي", label: "تحضير وثيقة الإطار التنموي", desc: "ترجمة الرؤية إلى برامج عمل محددة وتقسيمها حسب القطاعات (البنية التحتية، الاقتصاد، البيئة، الثقافة)." },
        { title: "خطة التنفيذ", label: "إعداد خطة التنفيذ ووصف المشاريع", desc: "تحديد المشاريع التفصيلية وتقدير ميزانية كل مشروع، وتحديد الفترة الزمنية للتنفيذ." },
        { title: "المتابعة والتقييم", label: "وضع خطط المتابعة", desc: "إنشاء مؤشرات قياس أداء (KPIs) للتأكد من أن التنفيذ يتم وفق المعايير المطلوبة." },
        { title: "إطلاق الخطة", label: "تبني وثيقة الخطة وإطلاقها", desc: "المصادقة الرسمية على الخطة من المجلس البلدي والجهات الحكومية المختصة ونشرها للجمهور." },
        { title: "التنفيذ الفعلي", label: "إجراءات التنفيذ", desc: "بدء العمل الميداني وطرح المناقصات وإدارة المشاريع بشكل مباشر لتحقيق النتائج." },
        { title: "حشد الموارد", label: "حشد الموارد وبناء الشراكات", desc: "التواصل مع المانحين والصناديق العربية والدولية لتأمين التمويل المالي اللازم للمشاريع." },
        { title: "التقييم المستمر", label: "متابعة وتقييم واطلاع", desc: "استمرار مراقبة النتائج وتقديم تقارير دورية للمجتمع المحلي حول الإنجازات والعقبات." },
        { title: "الخطة السنوية", label: "إعداد الخطة السنوية القادمة", desc: "بناءً على التقييم، يتم تحديث الأولويات للسنة المالية القادمة لضمان استمرارية التطوير." }
    ];

    const body = document.getElementById('diagramBody');
    const radius = 300;
    const centerX = body.offsetWidth / 2;
    const centerY = body.offsetHeight / 2;

    phases.forEach((p, i) => {
        const angle = (i * (360 / 11) - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * radius + centerX;
        const y = Math.sin(angle) * radius + centerY;

        const item = document.createElement('div');
        item.className = 'step-item';
        item.style.left = `${x - 90}px`;
        item.style.top = `${y - 40}px`;

        item.innerHTML = `
            <div class="step-num">${i + 1}</div>
            <div class="step-txt">${p.label}</div>
        `;

        item.onclick = () => {
            document.querySelectorAll('.step-item').forEach(s => s.classList.remove('active'));
            item.classList.add('active');
            
            const box = document.getElementById('infoBox');
            box.style.display = 'block';
            document.getElementById('infoTitle').innerText = `المرحلة ${i+1}: ${p.title}`;
            document.getElementById('infoText').innerText = p.desc;
            box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };

        body.appendChild(item);
    });