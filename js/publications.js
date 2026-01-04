    function openTab(evt, tabName) {
        // إخفاء كافة المحتويات
        var contents = document.getElementsByClassName("tab-content");
        for (var i = 0; i < contents.length; i++) {
            contents[i].classList.remove("active");
        }

        // إزالة الحالة النشطة من المربعات
        var tabs = document.getElementsByClassName("tab-card");
        for (var i = 0; i < tabs.length; i++) {
            tabs[i].classList.remove("active");
        }

        // إظهار المحتوى المختار
        document.getElementById(tabName).classList.add("active");
        
        // إضافة الحالة النشطة للمربع الذي ضغطنا عليه
        evt.currentTarget.classList.add("active");
    }