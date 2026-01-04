// 1. استدعاء النافبار
fetch("nav.html")
    .then(response => response.text())
    .then(data => {
        document.body.insertAdjacentHTML("afterbegin", data);
        
        // كود تشغيل القائمة في الموبايل
        const mobileToggle = document.querySelector('.mobile-toggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', function() {
                const menu = document.getElementById('navMenu');
                menu.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-times');
            });
        }

        // دروب داون الموبايل للينكات النافبار
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 1100 && this.nextElementSibling) {
                    e.preventDefault();
                    this.parentElement.classList.toggle('open');
                }
            });
        });
    });

// 2. استدعاء الفوتر
fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.body.insertAdjacentHTML("beforeend", data);

        // أ) حركة زر المشاركة السريع (Social Menu)
        const trigger = document.getElementById('socialTrigger');
        const sMenu = document.getElementById('socialMenu');
        if (trigger && sMenu) {
            trigger.addEventListener('click', () => {
                sMenu.classList.toggle('active');
                trigger.innerHTML = sMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-share-nodes"></i>';
            });
        }

        // ب) حل مشكلة الدروب داون المتعدد (صناع الجمال، اللقاءات، إلخ)
        const allAchBtns = document.querySelectorAll('.ach-btn');
        allAchBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // منع إغلاق القائمة فور فتحها بسبب حدث النقر العام
                
                // القائمة التي تتبع الزر الذي ضُغط عليه مباشرة
                const currentDrop = btn.nextElementSibling;

                // إغلاق أي قائمة أخرى مفتوحة قبل فتح الحالية
                document.querySelectorAll('.dropdown-side').forEach(drop => {
                    if (drop !== currentDrop) {
                        drop.style.display = 'none';
                        if(drop.previousElementSibling.querySelector('i')) {
                            drop.previousElementSibling.querySelector('i').style.transform = 'rotate(0deg)';
                        }
                    }
                });

                // تبديل حالة القائمة الحالية (فتح/إغلاق)
                const isOpen = currentDrop.style.display === 'block';
                currentDrop.style.display = isOpen ? 'none' : 'block';
                
                // تدوير السهم الخاص بالزر الحالي فقط
                const arrow = btn.querySelector('i');
                if (arrow) {
                    arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(-90deg)';
                }
            });
        });

        // إغلاق كل القوائم عند النقر في أي مكان خارجها (على الشاشة)
        document.addEventListener('click', () => {
            document.querySelectorAll('.dropdown-side').forEach(drop => {
                drop.style.display = 'none';
            });
            document.querySelectorAll('.ach-btn i').forEach(arrow => {
                arrow.style.transform = 'rotate(0deg)';
            });
        });
    });