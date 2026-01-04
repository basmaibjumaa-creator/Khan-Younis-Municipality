// --- 1. برمجة السلايدر (Hero Slider) ---
let heroIndex = 0;
const allHeroSlides = document.querySelectorAll('.hero-slide');
const allHeroNavs = document.querySelectorAll('.nav-item'); 
const slideInterval = 5000;

function updateHero(index) {
    allHeroSlides.forEach(s => s.classList.remove('active'));
    allHeroNavs.forEach(n => n.classList.remove('active'));
    
    heroIndex = (index + allHeroSlides.length) % allHeroSlides.length;
    allHeroSlides[heroIndex].classList.add('active');
    allHeroNavs[heroIndex].classList.add('active');
}

function next() { updateHero(heroIndex + 1); resetHeroTimer(); }
function prev() { updateHero(heroIndex - 1); resetHeroTimer(); }
function jump(i) { updateHero(i); resetHeroTimer(); }

let heroAutoTimer = setInterval(next, slideInterval);

function resetHeroTimer() {
    clearInterval(heroAutoTimer);
    heroAutoTimer = setInterval(next, slideInterval);
}

// --- 2. برمجة فلترة المشاريع (Projects Filter) ---
const filterButtons = document.querySelectorAll('.t-btn');
const allProjectCards = document.querySelectorAll('.p-item'); 

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // تغيير شكل الزر النشط
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterLabel = btn.getAttribute('data-filter');

        allProjectCards.forEach(card => {
            card.classList.remove('show');
            
            if (card.classList.contains(filterLabel)) {
                setTimeout(() => {
                    card.classList.add('show');
                }, 10);
            }
        });
    });
});

// --- 3. عداد الأرقام (Stats Counter) ---
const statCounters = document.querySelectorAll('.counter');
const statsSection = document.querySelector('.compact-stats');
let hasStarted = false;

window.addEventListener('scroll', () => {
    if (!statsSection) return;
    const pos = statsSection.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100 && !hasStarted) {
        statCounters.forEach(c => {
            const target = +c.getAttribute('data-target');
            let count = 0;
            const step = target / 50;
            const update = () => {
                count += step;
                if (count < target) {
                    c.innerText = Math.ceil(count);
                    setTimeout(update, 30);
                } else {
                    c.innerText = target;
                }
            };
            update();
        });
        hasStarted = true;
    }
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));