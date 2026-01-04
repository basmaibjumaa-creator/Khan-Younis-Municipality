// بيانات المشاريع
const fullData = {
    done: {
        1: [{ name: "إنشاء مركز تجاري بلدي", donor: "صندوق البلديات", field: "مباني", year: 2018, cost: "296,300" }, { name: "مخازن البلدية - النمساوي", donor: "CMWU", field: "منشآت", year: 2017, cost: "91,566" }],
        2: [{ name: "حوض تجميع الأمطار - حي الأمل", donor: "CMWU", field: "مياه", year: 2017, cost: "1,496,867" }, { name: "إعادة تأهيل شارع رقم 60", donor: "صندوق البلديات", field: "طرق", year: 2017, cost: "369,000" }],
        3: [{ name: "تعبيد شارع عمر المختار", donor: "البنك الإسلامي", field: "طرق", year: 2017, cost: "235,000" }, { name: "شبكة صرف صحي جورة اللوت", donor: "ANERA", field: "صرف", year: 2017, cost: "13,000" }]
    },
    now: { 
        1: [{ name: "تطوير الصرف الصحي", donor: "USAID", field: "بنية تحتية", year: 2024, cost: "500,000" }], 
        2: [], 3: [] 
    },
    soon: { 
        1: [{ name: "إنشاء حديقة بلدية", donor: "Oxfam", field: "ترفيه", year: 2025, cost: "450,000" }], 
        2: [], 3: [] 
    }
};

let currentCat = 'done';
let currentPage = 1;
const maxPages = 3;

// دالة رسم الجدول - يجب أن تكون عامة (Global)
window.renderTable = function() {
    const tbody = document.getElementById('tableBody');
    if (!tbody) return; // منع الخطأ إذا لم يجد الجدول
    
    tbody.innerHTML = '';
    const pageData = fullData[currentCat][currentPage] || [];
    
    if (pageData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:50px; color:#888;">لا توجد بيانات متاحة حالياً</td></tr>';
    } else {
        pageData.forEach(proj => {
            tbody.innerHTML += `
                <tr class="fade-in">
                    <td style="font-weight:700">${proj.name}</td>
                    <td>${proj.donor}</td>
                    <td><span class="badge-domain">${proj.field}</span></td>
                    <td>${proj.year}</td>
                    <td class="price-tag">${proj.cost}</td>
                </tr>`;
        });
    }
    updatePaginationUI();
};

// الدوال الخاصة بالأزرار - تم ربطها بـ window لضمان رؤيتها من الـ HTML
window.changeCategory = function(cat, btn) {
    currentCat = cat;
    currentPage = 1;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTable();
};

window.changePage = function(pageNum) {
    currentPage = pageNum;
    renderTable();
};

window.prevPage = function() { if (currentPage > 1) changePage(currentPage - 1); };
window.nextPage = function() { if (currentPage < maxPages) changePage(currentPage + 1); };

function updatePaginationUI() {
    for (let i = 1; i <= maxPages; i++) {
        const el = document.getElementById('p' + i);
        if (el) el.classList.toggle('active', i === currentPage);
    }
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    if (prev) prev.classList.toggle('disabled', currentPage === 1);
    if (next) next.classList.toggle('disabled', currentPage === maxPages);
}

// تشغيل الدالة فور جاهزية الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderTable);
} else {
    renderTable();
}