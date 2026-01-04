        // قاعدة البيانات الكاملة لجميع الأحياء (يمكنك تعبئة بقية الأسماء هنا)
        const membersData = {
            "center": [
                {name: "أ. محمد عبد الله الأسطل", role: "رئيس اللجنة"},
                {name: "أ. ياسين قاسم الأغا", role: "أمين السر"},
                {name: "أ. حسن علي حمدان", role: "أمين الصندوق"},
                {name: "م. نضال كامل العبادلة", role: "عضو"},
                {name: "أ. أحمد شبير", role: "عضو"}
            ],
            "shaikh": [
                {name: "أ. إبراهيم فايز ناصر", role: "رئيس اللجنة"},
                {name: "أ. يحيى خليل شبير", role: "عضو"},
                {name: "أ. سعيد محمود بربخ", role: "عضو"},
                {name: "أ. كمال وادي", role: "عضو"}
            ],
            "amal": [
                {name: "د. رامي أحمد أبو رزق", role: "رئيس اللجنة"},
                {name: "أ. بلال محمود أبو حية", role: "أمين السر"},
                {name: "أ. ميسرة إبراهيم النجار", role: "عضو"},
                {name: "أ. هاني صقر", role: "عضو"}
            ],
            "maen": [
                {name: "أ. جابر عوض الله معمر", role: "رئيس اللجنة"},
                {name: "أ. عادل سليمان الشاعر", role: "أمين السر"},
                {name: "أ. يوسف عمران", role: "عضو"}
            ],
            "moaskar": [
                {name: "أ. فوزي محمد برهوم", role: "رئيس اللجنة"},
                {name: "أ. تيسير رفيق شراب", role: "عضو"},
                {name: "أ. رزق البطة", role: "عضو"}
            ],
            "batn": [{name: "أ. يونس الأغا", role: "رئيس اللجنة"}, {name: "أ. فادي المصري", role: "عضو"}],
            "lot": [{name: "أ. نافذ الجبور", role: "رئيس اللجنة"}],
            "najjar": [{name: "أ. محمد النجار", role: "رئيس اللجنة"}],
            "rashwan": [{name: "أ. خالد أبو رشوان", role: "رئيس اللجنة"}],
            "qurain": [{name: "أ. صلاح القرين", role: "رئيس اللجنة"}],
            "manara": [{name: "أ. خليل المنارة", role: "رئيس اللجنة"}],
            "mahata": [{name: "أ. سمير المحطة", role: "رئيس اللجنة"}],
            "katiba": [{name: "أ. منذر الكتيبة", role: "رئيس اللجنة"}],
            "satar": [{name: "أ. ماجد الأغا", role: "رئيس اللجنة"}],
            "jalah": [{name: "أ. عبد الجلاء", role: "رئيس اللجنة"}],
            "nasr": [{name: "أ. محمد النصر", role: "رئيس اللجنة"}],
            "tahrir": [{name: "أ. علي التحرير", role: "رئيس اللجنة"}],
            "s_mawasi": [{name: "أ. إبراهيم المواصي", role: "رئيس اللجنة"}],
            "salam": [{name: "أ. أحمد رشوان", role: "رئيس اللجنة"}],
            "n_mawasi": [{name: "أ. سليم معمر", role: "رئيس اللجنة"}]
        };

        function renderMembers() {
            const select = document.getElementById('districtFilter');
            const key = select.value;
            const area = document.getElementById('resultArea');
            const body = document.getElementById('membersBody');
            const label = document.getElementById('currentDistrict');

            if(key && membersData[key]) {
                label.innerText = "قائمة أعضاء " + select.options[select.selectedIndex].text;
                body.innerHTML = membersData[key].map(m => `
                    <tr>
                        <td class="py-4 px-2 font-bold">${m.name}</td>
                        <td class="py-4 px-2 text-red-400 font-medium">${m.role}</td>
                    </tr>
                `).join('');
                area.classList.remove('hidden');
            } else {
                area.classList.add('hidden');
            }
        }