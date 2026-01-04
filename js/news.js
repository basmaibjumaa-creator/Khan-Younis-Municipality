        // بيانات الأخبار
        const newsData = [
            {
                id: 1,
                title: "بلدية المدينة تطلق مشروع إنارة ذكية في الأحياء السكنية",
                excerpt: "أطلقت بلدية المدينة مشروعاً مبتكراً للإنارة الذكية يعمل بالطاقة الشمسية ويتم التحكم به عن بعد، مما سيوفر الطاقة ويحسن مستوى الأمان في الأحياء السكنية.",
                image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                category: "مشاريع البلدية",
                date: "10 يونيو 2023",
                content: `
                    <p>أطلقت بلدية المدينة اليوم مشروعاً رائداً للإنارة الذكية في الأحياء السكنية، حيث سيتم استبدال أعمدة الإنارة التقليدية بنظام ذكي يعمل بالطاقة الشمسية مع إمكانية التحكم عن بعد.</p>
                    
                    <h3>مميزات المشروع</h3>
                    <p>يتميز المشروع الجديد بعدة مميزات، منها:</p>
                    <ul>
                        <li>ترشيد استهلاك الطاقة بنسبة تصل إلى 60%</li>
                        <li>إمكانية التحكم بشدة الإضاءة عن بعد حسب الحاجة</li>
                        <li>نظام إنذار ذاتي عند وجود أعطال</li>
                        <li>تكامل مع نظام المراقبة الذكية في المدينة</li>
                    </ul>
                    
                    <h3>مراحل التنفيذ</h3>
                    <p>سيتم تنفيذ المشروع على ثلاث مراحل:</p>
                    <ol>
                        <li>المرحلة الأولى: تغطية الأحياء المركزية (تم البدء بها)</li>
                        <li>المرحلة الثانية: توسعة المشروع ليشمل الأحياء الشرقية</li>
                        <li>المرحلة الثالثة: تعميم المشروع على كافة أحياء المدينة</li>
                    </ol>
                    
                    <p>ومن المتوقع أن يكتمل المشروع بالكامل خلال العام القادم، مما سيسهم في تحسين مستوى الأمان والخدمات المقدمة للمواطنين.</p>
                `
            },
            {
                id: 2,
                title: "توسعة حديقة المدينة المركزية بإضافة ألعاب أطفال ذكية",
                excerpt: "أعلنت البلدية عن إضافة قسم جديد في الحديقة المركزية يحتوي على ألعاب أطفال ذكية مزودة بتقنيات تعليمية وتفاعلية مبتكرة.",
                image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                category: "حدائق ومسطحات خضراء",
                date: "8 يونيو 2023",
                content: `
                    <p>أعلنت بلدية المدينة عن إتمام مشروع توسعة حديقة المدينة المركزية بإضافة قسم جديد مخصص للأطفال يحتوي على ألعاب ذكية وتفاعلية.</p>
                    
                    <h3>الألعاب الذكية المضافة</h3>
                    <p>يضم القسم الجديد مجموعة من الألعاب الذكية التي تجمع بين الترفيه والتعلم، منها:</p>
                    <ul>
                        <li>ألعاب تعليمية تفاعلية تعلم الأطفال أساسيات البرمجة</li>
                        <li>أرجوحات ذكية تتحكم بشدة الحركة حسب عمر الطفل</li>
                        <li>أرضية ذكية تفاعلية تستجيب لحركة الأطفال</li>
                        <li>ألعاب مائية تعليمية عن دورة المياه في الطبيعة</li>
                    </ul>
                    
                    <h3>أهداف المشروع</h3>
                    <p>يهدف هذا المشروع إلى:</p>
                    <ol>
                        <li>توفير مساحة آمنة وترفيهية وتعليمية للأطفال</li>
                        <li>تشجيع الأطفال على التعلم من خلال اللعب</li>
                        <li>تعزيز الوعي البيئي لدى النشء الجديد</li>
                        <li>توفير بيئة مناسبة للعائلات في المدينة</li>
                    </ol>
                    
                    <p>وستفتح الحديقة الجديدة أبوابها للجمهور بدءاً من يوم السبت القادم، مع تخصيص أوقات خاصة للأطفال ذوي الاحتياجات الخاصة.</p>
                `
            },
            {
                id: 3,
                title: "إطلاق تطبيق بلديتي الذكي للخدمات الإلكترونية",
                excerpt: "أطلقت البلدية تطبيقاً ذكياً جديداً يمكن المواطنين من تقديم الطلبات البلدية ومتابعتها إلكترونياً دون الحاجة للانتقال إلى مقر البلدية.",
                image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                category: "الخدمات الإلكترونية",
                date: "5 يونيو 2023",
                content: `
                    <p>في إطار سعيها لتحويل الخدمات البلدية إلى خدمات إلكترونية بالكامل، أطلقت بلدية المدينة تطبيق "بلديتي الذكي" الذي يمكن المواطنين من تقديم ومعالجة طلباتهم البلدية إلكترونياً.</p>
                    
                    <h3>مميزات التطبيق</h3>
                    <p>يتميز التطبيق الجديد بعدة إمكانيات، منها:</p>
                    <ul>
                        <li>تقديم طلبات تراخيص البناء وإصدار السندات</li>
                        <li>دفع الفواتير البلدية إلكترونياً</li>
                        <li>الإبلاغ عن المشكلات في الأحياء (إنارة معطلة، حفر، نفايات)</li>
                        <li>متابعة حالة الطلبات المقدمة</li>
                        <li>الاطلاع على آخر الأخبار والفعاليات البلدية</li>
                    </ul>
                    
                    <h3>كيفية الاستفادة</h3>
                    <p>يمكن للمواطنين تحميل التطبيق من متاجر التطبيقات الرسمية (App Store و Google Play) وتسجيل حساب باستخدام الهوية الوطنية. كما سيتم عقد ورش عمل في مراكز الأحياء لتعليم كبار السن كيفية استخدام التطبيق.</p>
                    
                    <p>يهدف هذا التطبيق إلى توفير الوقت والجهد على المواطنين، وتحسين مستوى الشفافية في تقديم الخدمات البلدية، والمساهمة في التحول الرقمي الذي تشهده المدينة.</p>
                `
            },
            {
                id: 4,
                title: "مشروع إعادة تأهيل شبكة الصرف الصحي في الأحياء القديمة",
                excerpt: "بدأت البلدية بمشروع طموح لإعادة تأهيل شبكة الصرف الصحي في الأحياء القديمة من المدينة بهدف تحسين الخدمات ومنع التلوث البيئي.",
                image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                category: "بنية تحتية",
                date: "1 يونيو 2023",
                content: `
                    <p>بدأت بلدية المدينة بتنفيذ مشروع إعادة تأهيل شبكة الصرف الصحي في الأحياء القديمة، الذي يعد أحد أكبر المشاريع البلدية لهذا العام.</p>
                    
                    <h3>تفاصيل المشروع</h3>
                    <p>يشمل المشروع استبدال خطوط الصرف الصحي القديمة التي تعود لـ 40 سنة بأخرى جديدة وفق أحدث المواصفات العالمية، بالإضافة إلى:</p>
                    <ul>
                        <li>توسعة قطر الأنابيب لاستيعاب الزيادة السكانية</li>
                        <li>تركيب نظام مراقبة ذكي لاكتشاف التسريبات</li>
                        <li>بناء محطات ضخ حديثة لتحسين كفاءة الشبكة</li>
                        <li>تطبيق نظام فصل مياه الأمطار عن مياه الصرف الصحي</li>
                    </ul>
                    
                    <h3>مراحل التنفيذ</h3>
                    <p>سيتم تنفيذ المشروع على أربع مراحل لتقليل الإزعاج للمواطنين:</p>
                    <ol>
                        <li>المرحلة الأولى: حي النخيل وحي الأمل (جاري التنفيذ)</li>
                        <li>المرحلة الثانية: حي السلام وحي الخليج</li>
                        <li>المرحلة الثالثة: حي الواحة وحي الربيع</li>
                        <li>المرحلة الرابعة: حي الضياء وحي النسيم</li>
                    </ol>
                    
                    <p>ومن المتوقع أن يكتمل المشروع خلال 18 شهراً، وسيسهم في تحسين الصحة العامة والبيئة في المدينة، ومنع مشكلات انسداد المجاري التي كانت تظهر في مواسم الأمطار.</p>
                `
            }
        ];

        // إنشاء مؤثرات الجسيمات المتحركة
        function createParticles() {
            const particlesBg = document.getElementById('particlesBg');
            
            for (let i = 0; i < 40; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                const size = Math.random() * 60 + 20;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.background = `rgba(216, 19, 36, ${Math.random() * 0.08 + 0.02})`;
                particle.style.animationDuration = `${Math.random() * 20 + 15}s`;
                particle.style.animationDelay = `${Math.random() * 5}s`;
                
                particlesBg.appendChild(particle);
            }
        }

        // عرض التاريخ والوقت الحالي
        function updateDateTime() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const dateString = now.toLocaleDateString('ar-SA', options);
            const timeString = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
            
            document.getElementById('currentDate').textContent = dateString;
            document.getElementById('currentTime').textContent = timeString;
        }

        // عرض الأخبار في الشبكة
        function displayNews() {
            const newsGrid = document.getElementById('newsGrid');
            newsGrid.innerHTML = '';
            
            newsData.forEach(news => {
                const newsCard = document.createElement('div');
                newsCard.classList.add('news-card');
                newsCard.innerHTML = `
                    <div class="news-image" onclick="showNewsDetail(${news.id})">
                        <img src="${news.image}" alt="${news.title}">
                        <div class="image-overlay">
                            <div class="expand-icon">
                                <i class="fas fa-plus"></i>
                            </div>
                        </div>
                        <span class="news-category">${news.category}</span>
                    </div>
                    <div class="news-content">
                        <div class="news-date">
                            <i class="far fa-calendar"></i> ${news.date}
                        </div>
                        <h3 class="news-title">${news.title}</h3>
                        <p class="news-excerpt">${news.excerpt}</p>
                        <button class="read-more" onclick="showNewsDetail(${news.id})">
                            <span>قراءة الخبر بالتفصيل</span>
                            <i class="fas fa-arrow-left"></i>
                        </button>
                    </div>
                `;
                newsGrid.appendChild(newsCard);
            });
        }

        // عرض تفاصيل الخبر
        function showNewsDetail(newsId) {
            const news = newsData.find(item => item.id === newsId);
            const newsDetail = document.getElementById('newsDetail');
            const newsGrid = document.getElementById('newsGrid');
            
            if (!news) return;
            
            newsDetail.innerHTML = `
                <button class="back-button" onclick="hideNewsDetail()">
                    <i class="fas fa-arrow-right"></i>
                    <span>العودة إلى الأخبار</span>
                </button>
                <div class="detail-header">
                    <h1 class="detail-title">${news.title}</h1>
                    <div class="detail-meta">
                        <span><i class="far fa-calendar"></i> ${news.date}</span>
                        <span><i class="fas fa-tag"></i> ${news.category}</span>
                    </div>
                </div>
                <div class="detail-image" onclick="zoomImage(this)">
                    <img src="${news.image}" alt="${news.title}">
                    <div class="detail-overlay">
                        <div class="expand-icon">
                            <i class="fas fa-expand"></i>
                        </div>
                    </div>
                </div>
                <div class="detail-content">
                    ${news.content}
                </div>
            `;
            
            newsGrid.style.display = 'none';
            newsDetail.style.display = 'block';
            
            // التمرير لأعلى الصفحة
            window.scrollTo({ top: newsDetail.offsetTop - 100, behavior: 'smooth' });
        }

        // تكبير الصورة عند الضغط عليها
        function zoomImage(element) {
            const img = element.querySelector('img');
            const isZoomed = img.style.transform === 'scale(1.8)';
            
            if (isZoomed) {
                img.style.transform = 'scale(1)';
                element.style.cursor = 'zoom-in';
            } else {
                img.style.transform = 'scale(1.8)';
                element.style.cursor = 'zoom-out';
            }
        }

        // إخفاء تفاصيل الخبر
        function hideNewsDetail() {
            const newsDetail = document.getElementById('newsDetail');
            const newsGrid = document.getElementById('newsGrid');
            
            newsDetail.style.display = 'none';
            newsGrid.style.display = 'grid';
            
            // التمرير لأعلى الصفحة
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // تحديث إحصاءات الصفحة
        function updateStats() {
            // تأثير العد
            function animateCounter(element, target, duration = 2000) {
                const increment = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    if (element.id === 'satisfactionRate') {
                        element.textContent = Math.floor(current) + '%';
                    } else {
                        element.textContent = Math.floor(current).toLocaleString();
                    }
                }, 16);
            }
            
            animateCounter(document.getElementById('newsCount'), newsData.length);
            animateCounter(document.getElementById('projectCount'), 47);
            animateCounter(document.getElementById('serviceCount'), 32);
            animateCounter(document.getElementById('satisfactionRate'), 94);
        }

        // تأثير التمرير على الهيدر
        function handleScroll() {
            const header = document.getElementById('mainHeader');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // تهيئة الصفحة عند التحميل
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            updateDateTime();
            displayNews();
            updateStats();
            
            // تحديث الوقت كل دقيقة
            setInterval(updateDateTime, 60000);
            
            // تأثيرات عند التمرير
            window.addEventListener('scroll', handleScroll);
            
            // إضافة تأثيرات عند تحميل الصفحة
            setTimeout(() => {
                document.body.style.opacity = 1;
            }, 100);
        });

        // تعيين الشفافية الأولية للجسم
        document.body.style.opacity = 0;
        document.body.style.transition = 'opacity 0.5s ease';
