        const tasksData = [
            { title: "التصاميم الإنشائية", icon: "fa-drafting-compass", desc: "إعداد التصاميم للمشاريع والطرق والمباني والأسواق طبقاً للاحتياجات." },
            { title: "شبكة الإنارة", icon: "fa-lightbulb", desc: "تطوير الطرق والمرافق العامة وشبكة الإنارة من خلال التصميم والتنفيذ." },
            { title: "تنظيم المرور", icon: "fa-road", desc: "تنظيم حركة المرور بوضع الإشارات ودهان ممرات المشاة وأحجار الجبهة." },
            { title: "متابعة المشاريع", icon: "fa-check-double", desc: "متابعة اتفاقيات المشاريع مع الجهات المانحة وبناء قاعدة بيانات محوسبة." },
            { title: "أعمال الصيانة", icon: "fa-tools", desc: "الإشراف الدوري على صيانة منشآت البلدية والمرافق العامة لضمان استدامتها." },
            { title: "إعداد العطاءات", icon: "fa-file-invoice", desc: "تجهيز وثائق المناقصات والمواصفات الفنية وجداول الكميات الخاصة بالمشاريع." },
            { title: "تأهيل المقاولين", icon: "fa-users", desc: "دراسة ملفات المقاولين والمكاتب الاستشارية وتصنيفهم للعمل في مشاريع البلدية." },
            { title: "تقارير الإنجاز", icon: "fa-chart-line", desc: "إصدار التقارير الدورية والختامية للمشاريع المنجزة لرفعها للإدارة العليا." },
            { title: "تطوير المرافق", icon: "fa-city", desc: "تخطيط وتطوير الحدائق العامة والأسواق المركزية والساحات المجتمعية." },
            { title: "تسويق المشاريع", icon: "fa-handshake", desc: "إعداد المقترحات وجلب التمويل اللازم من الجهات المانحة الدولية والمحلية." },
            { title: "قاعدة البيانات", icon: "fa-database", desc: "بناء نظام محوسب يضم كافة تفاصيل البيانات الإنشائية والمشاريع المستقبلية." }
        ];

        const dotsNav = document.getElementById('dotsNav');
        const taskContent = document.getElementById('taskContent');

        // توليد النقاط
        tasksData.forEach((task, index) => {
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.onclick = () => updateTask(index);
            dotsNav.appendChild(dot);
        });

        function updateTask(index) {
            // تحديث النقاط
            document.querySelectorAll('.dot').forEach((d, i) => {
                d.classList.toggle('active', i === index);
            });

            // إضافة تأثير الحركة للمحتوى
            taskContent.classList.remove('fade-in-right');
            void taskContent.offsetWidth; 
            taskContent.classList.add('fade-in-right');

            // تغيير النصوص والأيقونة
            document.getElementById('taskTitle').innerText = tasksData[index].title;
            document.getElementById('taskDesc').innerText = tasksData[index].desc;
            document.getElementById('taskIcon').className = `fas ${tasksData[index].icon}`;
        }

        // حركة الخلفية التفاعلية
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            document.querySelector('.bg-shapes').style.background = 
                `radial-gradient(circle at ${x * 100}% ${y * 100}%, #f3f4f7 0%, #ffffff 100%)`;
        });
